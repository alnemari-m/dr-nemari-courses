// Dr. Nemari's digital logic labs. The evaluator also runs directly in Node.
(() => {
  'use strict';

  const gateValue = {
    AND: pins => Number(pins.every(Boolean)),
    NAND: pins => Number(!pins.every(Boolean)),
    OR: pins => Number(pins.some(Boolean)),
    NOR: pins => Number(!pins.some(Boolean)),
    XOR: pins => pins.reduce((a, b) => a ^ b, 0),
    XNOR: pins => 1 ^ gateValue.XOR(pins),
    NOT: ([a]) => 1 - a,
    BUF: ([a]) => a
  };

  // Visit drivers before receivers, even when the author lists gates out of order.
  function compile(circuit) {
    const depth = new Map(circuit.inputs.map(name => [name, 0]));
    const gates = new Map(circuit.gates.map(gate => [gate.id, gate]));
    const active = new Set();
    const order = [];
    function visit(name) {
      if (depth.has(name)) return depth.get(name);
      const gate = gates.get(name);
      if (!gate || active.has(name)) throw new Error('Invalid circuit connection at ' + name);
      active.add(name);
      const level = 1 + Math.max(...gate.in.map(visit));
      depth.set(name, level);
      active.delete(name);
      order.push(gate);
      return level;
    }
    circuit.gates.forEach(gate => visit(gate.id));
    Object.values(circuit.outputs).forEach(visit);
    return { depth, order };
  }

  function signals(circuit, inputs, order) {
    const net = new Map(circuit.inputs.map(name => [name, Number(inputs[name])]));
    for (const gate of order) {
      net.set(gate.id, gateValue[gate.type](gate.in.map(name => net.get(name))));
    }
    return net;
  }

  function evalCircuit(step, inputs) {
    const net = signals(step, inputs, compile(step).order);
    return Object.fromEntries(Object.entries(step.outputs).map(([name, driver]) => [name, net.get(driver)]));
  }

  function combinations(inputs) {
    return Array.from({ length: 2 ** inputs.length }, (_, n) =>
      n.toString(2).padStart(inputs.length, '0'));
  }
  const setting = (inputs, bits) => Object.fromEntries(inputs.map((name, i) => [name, Number(bits[i])]));
  const rowKey = (inputs, values) => inputs.map(name => values[name]).join('');
  const wordCount = text => (text.trim().match(/\S+/gu) || []).length;
  const normalize = text => String(text).toLowerCase().replace(/\s/gu, '');

  function asNumber(value) {
    const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
    const parts = value.trim().split('/').map(part => part.trim());
    if (parts.length > 2 || !parts.every(part => decimal.test(part))) return NaN;
    return Number(parts[0]) / (parts.length === 2 ? Number(parts[1]) : 1);
  }

  function check(step, response) {
    switch (step.type) {
      case 'guess': return Number.isInteger(response) && response >= 0 && response < step.options.length;
      case 'input': {
        if (typeof response !== 'string' || !response.trim()) return false;
        const { num, tol = 0, text = [] } = step.accept || {};
        const actual = asNumber(response);
        if (num != null && Number.isFinite(actual) &&
            actual >= Number(num) - tol && actual <= Number(num) + Number(tol)) return true;
        const alternatives = num == null && !text.length ? [step.answer] : text;
        return alternatives.some(value => normalize(value) === normalize(response));
      }
      case 'choice': return response === step.correct;
      case 'bits':
      case 'grid': return typeof response === 'string' && response === String(step.answer);
      case 'circuit':
        if (step.mode === 'mystery') return response === step.answer;
        if (step.mode === 'play') {
          return Array.isArray(response) && combinations(step.inputs).every(bits => response.includes(bits));
        }
        if (!response || !step.inputs.every(name => [0, 1].includes(response[name]))) return false;
        const outputs = evalCircuit(step, response);
        return Object.entries(step.target).every(([name, bit]) => outputs[name] === Number(bit));
      case 'explain':
        return typeof response?.text === 'string' && wordCount(response.text) >= 25 &&
          step.rubric.every((_, i) => response.ticks?.[i] === true);
      default: return false;
    }
  }

  globalThis.Lab = { evalCircuit, check };
  if (typeof document === 'undefined') return;

  function el(parent, tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    parent.append(node);
    return node;
  }

  function markdown(node, source, inline = false) {
    source = String(source ?? '');
    if (window.marked) {
      // Keep TeX underscores, braces and double backslashes away from Markdown's escapes.
      let prefix = 'DRNLABMATH';
      while (source.includes(prefix)) prefix += 'Q';
      const math = [];
      const protectedSource = source.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, tex =>
        prefix + (math.push(tex) - 1) + 'END');
      const html = window.marked.parse(protectedSource).trim();
      const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
      node.innerHTML = html.replace(new RegExp(prefix + '(\\d+)END', 'g'), (_, i) =>
        math[i].replace(/[&<>"']/g, char => escapes[char]));
      if (inline && node.childNodes.length === 1 && node.firstChild.nodeName === 'P') {
        node.replaceChildren(...node.firstChild.childNodes);
      }
    } else {
      node.textContent = source;
    }
    window.renderMathInElement?.(node, { delimiters: [
      { left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }
    ], throwOnError: false });
  }

  function button(parent, text, action, className) {
    const node = el(parent, 'button', className, text);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  function svg(parent, tag, attrs, text) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
    if (text != null) node.textContent = text;
    parent.append(node);
    return node;
  }

  const isRound = type => ['NAND', 'NOR', 'NOT', 'XNOR'].includes(type);
  const bodyWidth = type => ({ AND: 60, NAND: 60, NOT: 55, BUF: 55 })[type] || 70;
  const portOffset = (i, count, spacing) => (i - (count - 1) / 2) * spacing;

  function outletX(node) {
    if (node.kind === 'input') return node.x + 24;
    if (node.kind === 'box') return node.x + 74;
    if (node.kind === 'gate') return node.x + bodyWidth(node.gate.type) + (isRound(node.gate.type) ? 8 : 0);
    return node.x;
  }

  function pinOffset(node, i) {
    if (node.kind === 'box') return portOffset(i, node.pins.length, 22);
    if (node.kind === 'gate' && node.pins.length > 1) {
      return portOffset(i, node.pins.length, 22 / (node.pins.length - 1));
    }
    return 0;
  }

  // A receiver may line up with its own driver. Keep other horizontal runs
  // clear of that row, including the space used by junction dots and gaps.
  function placeRow(node, preferred, minimum, drivers) {
    const fits = y => node.pins.every(({ name }, i) => {
      const row = y + pinOffset(node, i);
      return drivers.every(driver => (driver.name === name && driver.y === row) || Math.abs(driver.y - row) >= 10);
    });
    const center = Math.max(minimum, preferred);
    for (let offset = 0; ; offset++) {
      if (fits(center + offset)) return center + offset;
      if (offset && center - offset >= minimum && fits(center - offset)) return center - offset;
    }
  }

  // With the left trunk first, only the right driver's lead and the left
  // trunk's outgoing taps can cross the other net.
  function crossings(left, right) {
    const spans = (net, y) => net.top < y && y < net.bottom;
    return Number(spans(left, right.y)) + left.receivers.filter(end => spans(right, end.y)).length;
  }

  // A bypass in each intermediate column gives long connections their own clear lane.
  // Lay out each column in upstream order, sharing a bypass for all taps of one net.
  function layout(circuit, mystery) {
    const { depth, order } = compile(circuit);
    const last = mystery ? 2 : Math.max(0, ...depth.values()) + 1;
    const columns = Array.from({ length: last + 1 }, () => []);
    const sources = new Map();
    circuit.inputs.forEach(name => {
      const node = { kind: 'input', name, level: 0, pins: [] };
      columns[0].push(node);
      sources.set(name, node);
    });
    const pass = columns.map(() => new Map());
    function connect(source, dest, name) {
      for (let i = source.level + 1; i < dest.level; i++) {
        if (!pass[i].has(name)) {
          const relay = { kind: 'pass', level: i, name, pins: [{ source, name }] };
          columns[i].push(relay);
          pass[i].set(name, relay);
        }
        source = pass[i].get(name);
      }
      dest.pins.push({ source, name });
    }
    const outputs = Object.entries(circuit.outputs);
    let box;
    if (mystery) {
      box = { kind: 'box', level: 1, pins: [] };
      columns[1].push(box);
      circuit.inputs.forEach(name => connect(sources.get(name), box, name));
    } else {
      for (const gate of order) {
        const node = { kind: 'gate', level: depth.get(gate.id), gate, pins: [] };
        columns[node.level].push(node);
        gate.in.forEach(name => connect(sources.get(name), node, name));
        sources.set(gate.id, node);
      }
    }
    outputs.forEach(([name, driver], i) => {
      const node = { kind: 'output', level: last, name, pins: [], port: i };
      columns[last].push(node);
      connect(mystery ? box : sources.get(driver), node, mystery ? name : driver);
    });

    const span = node => {
      if (node.kind === 'pass') return 26;
      if (node.kind === 'box') return Math.max(94, 26 * Math.max(outputs.length, node.pins.length) + 40);
      return node.kind === 'gate' ? 88 : 68;
    };
    const heights = columns.map(column => column.reduce((sum, node) => sum + span(node), 0));
    const idealHeight = Math.max(120, ...heights.map(h => h + 24));
    let height = idealHeight;
    let x = 15 + Math.max(...circuit.inputs.map(name => name.length * 9)) + 31;
    let right = x;
    const nets = [];
    columns.forEach((column, i) => {
      const center = node => node.pins.reduce((sum, pin) => sum + pin.source.y, 0) / node.pins.length;
      if (i > 0 && i < last) column.sort((a, b) => center(a) - center(b));
      const byName = new Map();
      for (const node of column) {
        for (const { source, name } of node.pins) {
          if (byName.has(name)) continue;
          const output = source.kind === 'box';
          const y = source.y + (output ? portOffset(node.port, outputs.length, 22) : 0);
          byName.set(name, { name, x: outletX(source), y, output, receivers: [] });
        }
      }
      const drivers = [...byName.values()].sort((a, b) => a.y - b.y);
      const firstChannel = right + 22;
      const channelPitch = 16;
      // Leave a straight approach even at the left rim of a lamp (x - 12).
      if (drivers.length) x = firstChannel + (drivers.length - 1) * channelPitch + 32;

      let y = (idealHeight - heights[i]) / 2;
      let bottom = 0;
      for (const node of column) {
        const half = span(node) / 2;
        let preferred = y + half;
        if (node.pins.length === 1) {
          const sourceY = byName.get(node.pins[0].name).y;
          if (Math.abs(sourceY - preferred) <= half) preferred = sourceY;
        }
        node.x = x;
        node.y = placeRow(node, preferred, bottom + half, drivers);
        bottom = node.y + half - 10;
        height = Math.max(height, node.y + half + 12);
        y += 2 * half;
        node.pins.forEach(({ name }, p) => {
          const dy = pinOffset(node, p);
          let endX = x;
          if (node.kind === 'output') endX -= 12;
          if (node.kind === 'gate' && node.gate.type.endsWith('OR')) endX += 7.5 * (1 - (dy / 25) ** 2);
          byName.get(name).receivers.push({ x: endX, y: node.y + dy });
        });
      }
      const lanes = [];
      for (const net of drivers) {
        const rows = net.receivers.map(end => end.y);
        net.top = Math.min(net.y, ...rows);
        net.bottom = Math.max(net.y, ...rows);
        let i = lanes.length;
        while (i > 0 && crossings(net, lanes[i - 1]) < crossings(lanes[i - 1], net)) i--;
        lanes.splice(i, 0, net);
      }
      lanes.forEach((net, lane) => { net.channel = firstChannel + lane * channelPitch; });
      nets.push(...lanes);
      right = Math.max(...column.map(outletX));
    });
    const width = columns[last][0].x + 28 + Math.max(...outputs.map(([name]) => name.length * 9));
    return { columns, nets, width, height, order };
  }

  // Right-facing ANSI silhouettes from the NAND pilot, in local gate coordinates.
  function drawGate(parent, node) {
    const type = node.gate.type;
    const group = svg(parent, 'g', { transform: 'translate(' + node.x + ' ' + node.y + ')' });
    svg(group, 'title', {}, node.gate.id + ' = ' + type + '(' + node.gate.in.join(', ') + ')');
    let d;
    if (type === 'AND' || type === 'NAND') d = 'M0 -25H35A25 25 0 0 1 35 25H0Z';
    else if (type === 'NOT' || type === 'BUF') d = 'M0 -25L55 0L0 25Z';
    else d = 'M0 -25Q45 -25 70 0Q45 25 0 25Q15 0 0 -25Z';
    svg(group, 'path', { class: 'lab-symbol', d });
    if (type.includes('X')) svg(group, 'path', { class: 'lab-xor', d: 'M-6 -25Q9 0 -6 25' });
    if (isRound(type)) svg(group, 'circle', { class: 'lab-symbol', cx: bodyWidth(type) + 4, cy: 0, r: 4 });
    svg(group, 'text', { class: 'lab-gate-name', x: 28, y: 4, 'text-anchor': 'middle' }, type);
  }

  function drawNet(wires, { name, output, x, y, channel, top, bottom, receivers }) {
    const group = svg(wires, 'g', { class: 'lab-net' });
    const start = 'M' + x + ' ' + y;
    const lead = start + 'H' + channel;
    // Pulses follow the complete driver-to-pin routes, splitting at the tap.
    const paths = receivers.map(end => end.y === y ? start + 'H' + end.x :
      lead + 'V' + end.y + 'H' + end.x);
    let d = paths[0];
    const taps = [];
    if (receivers.length > 1) {
      const rows = receivers.map(end => end.y);
      d = lead + 'M' + channel + ' ' + top + 'V' + bottom;
      for (const end of receivers) d += 'M' + channel + ' ' + end.y + 'H' + end.x;
      for (const row of new Set([y, ...rows])) {
        if ((top < row && row < bottom) || (row === y && rows.includes(y))) taps.push(row);
      }
    }
    // Paint the entire net's crossing clearance before any of its own ink.
    svg(group, 'path', { class: 'lab-wire-gap', d });
    svg(group, 'path', { class: 'lab-wire', d });
    for (const row of taps) svg(group, 'circle', { class: 'lab-junction', cx: channel, cy: row, r: 2.6 });
    return { name, output, group, paths, stops: [] };
  }

  function pulse(group, d) {
    if (!group.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dash = svg(group, 'path', { class: 'lab-pulse', d });
    const length = dash.getTotalLength();
    dash.setAttribute('stroke-dasharray', '8 ' + (length + 20));
    const run = dash.animate([{ strokeDashoffset: 8 }, { strokeDashoffset: -length }],
      { duration: length * 2, easing: 'linear' });
    run.onfinish = () => dash.remove();
    return () => { run.cancel(); dash.remove(); };
  }

  function circuitBoard(parent, circuit, mystery, onToggle) {
    const { columns, nets, width, height, order } = layout(circuit, mystery);
    const board = el(parent, 'div', 'lab-board');
    const drawing = svg(board, 'svg', { viewBox: '0 0 ' + width + ' ' + height, width, height,
      role: 'group', 'aria-label': mystery ? 'Mystery circuit' : 'Logic circuit' });
    drawing.style.setProperty('--board-min', Math.ceil(width * 44 / 48) + 'px');
    drawing.style.setProperty('--board-ideal', width + 'px');
    const wires = svg(drawing, 'g', { 'aria-hidden': 'true' });
    const parts = svg(drawing, 'g', {});
    const toggles = [], lamps = [];
    const traces = nets.map(net => drawNet(wires, net));
    const reading = el(board, 'span', 'lab-accessible');
    reading.setAttribute('role', 'status');
    const outputNames = Object.keys(circuit.outputs);

    columns.forEach(column => {
      column.forEach(node => {
        const { x, y, name } = node;
        if (node.kind === 'gate') drawGate(parts, node);
        if (node.kind === 'box') {
          const h = Math.max(66, 22 * Math.max(node.pins.length, outputNames.length) + 18);
          svg(parts, 'rect', { class: 'lab-symbol', x, y: y - h / 2, width: 74, height: h, rx: 8 });
          svg(parts, 'text', { class: 'lab-question', x: x + 37, y: y + 9, 'text-anchor': 'middle' }, '?');
        }
        if (node.kind === 'input') {
          svg(parts, 'text', { class: 'lab-signal-name', x: x - 31, y: y + 5, 'text-anchor': 'end' }, name);
          const hit = svg(parts, 'foreignObject', { x: x - 24, y: y - 24, width: 48, height: 48 });
          const control = button(hit, '', () => onToggle(name), 'lab-toggle');
          toggles.push({ name, control });
        }
        if (node.kind === 'output') {
          const lamp = svg(parts, 'circle', { class: 'lab-lamp', cx: x, cy: y, r: 12 });
          const digit = svg(parts, 'text', { class: 'lab-lamp-bit', x, y: y + 4, 'text-anchor': 'middle' });
          svg(parts, 'text', { class: 'lab-signal-name', x: x + 20, y: y + 5 }, name);
          lamps.push({ name, lamp, digit });
        }
      });
    });

    return function update(inputs, probed, disabled, wrongOutput) {
      const net = signals(circuit, inputs, order);
      const out = name => !mystery || probed ? net.get(circuit.outputs[name]) : null;
      for (const trace of traces) {
        const value = trace.output ? out(trace.name) : net.get(trace.name);
        if (trace.value === value) continue;
        trace.stops.forEach(stop => stop?.());
        trace.stops = [];
        trace.group.dataset.value = value ?? '?';
        if (trace.value === 0 && value === 1) trace.stops = trace.paths.map(d => pulse(trace.group, d));
        trace.value = value;
      }
      toggles.forEach(({ name, control }) => {
        control.textContent = inputs[name];
        control.disabled = disabled;
        control.setAttribute('aria-label', 'Input ' + name + ' = ' + inputs[name]);
        control.setAttribute('aria-pressed', Boolean(inputs[name]));
      });
      lamps.forEach(({ name, lamp, digit }) => {
        const value = out(name) ?? '?';
        lamp.dataset.value = value;
        lamp.classList.toggle('lab-miss', name === wrongOutput);
        digit.textContent = value;
        lamp.setAttribute('role', 'img');
        lamp.setAttribute('aria-label', 'Output ' + name + ' = ' + value);
      });
      const summary = lamps.map(({ name }) => name + ' = ' + (out(name) ?? '?')).join(', ');
      if (reading.textContent !== summary) reading.textContent = summary;
    };
  }

  function table(parent, headings, label) {
    const wrap = el(parent, 'div', 'lab-table-wrap');
    const tab = el(wrap, 'table', 'lab-table');
    tab.setAttribute('aria-label', label);
    const row = el(el(tab, 'thead'), 'tr');
    headings.forEach(name => { el(row, 'th', '', name).scope = 'col'; });
    return el(tab, 'tbody');
  }

  function truthTable(parent, circuit, keys) {
    const names = Object.keys(circuit.outputs);
    const rows = table(parent, [...circuit.inputs, ...names], 'Observed truth table');
    const entries = keys.map(bits => {
      const tr = el(rows, 'tr');
      for (const bit of bits) el(tr, 'td', '', bit);
      const values = evalCircuit(circuit, setting(circuit.inputs, bits));
      return { bits, tr, cells: names.map(name => ({ td: el(tr, 'td'), value: values[name] })) };
    });
    return (current, seen) => entries.forEach(({ bits, tr, cells }) => {
      tr.classList.toggle('lab-current', current === bits);
      cells.forEach(({ td, value }) => {
        td.textContent = seen.includes(bits) ? value : '·';
        td.dataset.value = seen.includes(bits) ? value : '';
        td.setAttribute('aria-label', seen.includes(bits) ? String(value) : 'Untested');
      });
    });
  }

  function bitsValue(bits, show) {
    const value = BigInt('0b' + bits);
    if (show === 'hex') return '0x' + value.toString(16).toUpperCase().padStart(Math.ceil(bits.length / 4), '0');
    return String(show === 'signed' && bits[0] === '1' ? value - 2n ** BigInt(bits.length) : value);
  }

  function choiceButtons(ui, parent, mystery = false) {
    const { step, state } = ui;
    const group = el(parent, 'div', 'lab-options');
    const buttons = step.options.map((option, i) => {
      const value = mystery ? option : i;
      const b = button(group, '', () => ui.submit(value));
      markdown(b, option, true);
      return { b, value };
    });
    return () => {
      for (const { b, value } of buttons) {
        const missed = state.rejected?.includes(value) || false;
        const selected = state.response === value;
        const answer = mystery ? step.answer : step.correct;
        const correct = Boolean(state.result) && value === answer;
        b.disabled = ui.closed() || missed;
        b.classList.toggle('lab-picked', step.type === 'guess' && selected);
        b.classList.toggle('lab-answer', correct);
        b.classList.toggle('lab-rejected', missed);
        b.setAttribute('aria-pressed', state.result === 'revealed' ? correct : selected);
      }
    };
  }

  function inputField(ui) {
    const { step, state, body } = ui;
    const form = el(body, 'form', 'lab-row');
    const field = el(form, 'input', 'lab-field');
    field.type = 'text';
    field.autocomplete = 'off';
    field.setAttribute('aria-labelledby', ui.promptId);
    const go = el(form, 'button', 'lab-go', 'Check');
    go.type = 'submit';
    field.addEventListener('input', () => {
      state.response = field.value;
      ui.change();
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (field.value.trim()) ui.submit(field.value);
    });
    return () => {
      const value = state.result === 'revealed' ? step.answer : state.response ?? '';
      if (field.value !== value) field.value = value;
      field.disabled = ui.closed();
      go.disabled = ui.closed() || !field.value.trim();
      field.classList.toggle('lab-miss', state.mark === true);
    };
  }

  function checkButton(ui) {
    return button(ui.body, 'Check', () => ui.submit(ui.state.response), 'lab-go');
  }

  function binaryEditor(ui, isGrid) {
    const { step, state, body } = ui;
    const cells = [], values = isGrid ? String(step.values) : '01';
    const count = isGrid ? step.rows.flat().filter(value => value === '?').length : step.width;
    state.response ??= (isGrid ? ' ' : '0').repeat(count);
    function toggleAt(parent, label) {
      const i = cells.length;
      const b = button(parent, '', () => {
        const bits = [...state.response];
        bits[i] = values[(values.indexOf(bits[i]) + 1) % values.length];
        state.response = bits.join('');
        ui.change();
      }, 'lab-bit');
      cells.push({ b, label });
    }
    let board, readout;
    if (isGrid) {
      if (step.circuit) board = interactiveBoard(ui, step.circuit);
      const rows = table(body, step.head, 'Answer grid');
      step.rows.forEach((row, r) => {
        const tr = el(rows, 'tr');
        row.forEach((value, c) => {
          const td = el(tr, 'td');
          if (value === '?') toggleAt(td, 'Row ' + (r + 1) + ', ' + step.head[c]);
          else td.textContent = value;
        });
      });
    } else {
      const strip = el(body, 'div', 'lab-bits');
      strip.dir = 'ltr';
      for (let i = 0; i < count; i++) toggleAt(strip, 'Bit ' + (count - i - 1));
      if (step.show && step.show !== 'none') readout = el(body, 'output', 'lab-readout');
    }
    const go = checkButton(ui);
    return () => {
      const bits = state.result === 'revealed' ? String(step.answer) : state.response;
      cells.forEach(({ b, label }, i) => {
        const v = bits[i];
        b.textContent = v === ' ' ? '·' : v;
        b.dataset.value = v;
        b.setAttribute('aria-label', label + ' = ' + (v === ' ' ? 'blank' : v));
        if (!isGrid) b.setAttribute('aria-pressed', v === '1');
        b.disabled = ui.closed();
        b.classList.toggle('lab-miss', state.mark === i);
      });
      if (readout) readout.textContent = step.show + ' = ' + bitsValue(bits, step.show);
      go.disabled = ui.closed();
      board?.();
    };
  }

  // Grid previews and circuit steps use the same switches and the same saved inputs.
  function interactiveBoard(ui, circuit, onChange, mystery = false) {
    const { state } = ui;
    state.inputs ??= setting(circuit.inputs, '0'.repeat(circuit.inputs.length));
    const draw = circuitBoard(ui.body, circuit, mystery, name => {
      state.inputs[name] ^= 1;
      if (onChange) onChange();
      else ui.change();
    });
    return (readOnly = false) => {
      const inputs = state.solution ?? state.inputs;
      const known = state.seen?.includes(rowKey(circuit.inputs, inputs));
      draw(inputs, known, ui.locked || readOnly, state.mark);
    };
  }

  function circuitExercise(ui) {
    const { step, state, body } = ui;
    const keys = combinations(step.inputs);
    const isPlay = step.mode === 'play', mystery = step.mode === 'mystery';
    state.seen ??= [];
    const key = () => rowKey(step.inputs, state.inputs);
    const probes = Math.min(keys.length, step.probes ?? 0);
    function visit() {
      if (!state.seen.includes(key())) state.seen.push(key());
      if (isPlay && !state.result && check(step, state.seen)) ui.finish('done');
      else ui.change();
    }
    const board = interactiveBoard(ui, step, isPlay ? visit : () => ui.change(), mystery);
    let outputs, log, action, counter, options, paintOptions;
    if (step.mode === 'target') {
      outputs = el(body, 'p', 'lab-readout', 'Target  ' + Object.entries(step.target)
        .map(([name, bit]) => name + ' = ' + bit).join(' · '));
      action = button(body, 'Check', () => ui.submit({ ...state.inputs }), 'lab-go');
    } else {
      const row = el(body, 'div', 'lab-row');
      if (mystery) action = button(row, 'Test this row', visit, 'lab-go');
      counter = el(row, 'span', 'lab-counter');
      counter.setAttribute('role', 'status');
      log = truthTable(body, step, keys);
      if (mystery) {
        options = el(body, 'div');
        el(options, 'p', 'lab-question-label', 'Which gate is inside?');
        paintOptions = choiceButtons(ui, options, true);
      }
    }
    return () => {
      if (isPlay && !ui.locked && !state.seen.length) {
        state.seen.push(key());
        ui.save();
      }
      board(step.mode === 'target' && !!state.result);
      if (outputs) {
        action.disabled = ui.closed();
        return;
      }
      log(key(), state.seen);
      if (mystery) {
        const left = probes - state.seen.length;
        action.disabled = ui.closed() || left <= 0 || state.seen.includes(key());
        counter.textContent = left + (left === 1 ? ' probe left' : ' probes left');
        options.hidden = left > 0;
        paintOptions();
      } else {
        counter.textContent = state.seen.length + ' of ' + keys.length + ' input settings visited';
      }
    };
  }

  function explainBack(ui) {
    const { body, step, state } = ui;
    state.response ??= { text: '', ticks: step.rubric.map(() => false) };
    const answer = state.response;
    const field = el(body, 'textarea', 'lab-field');
    field.rows = 4;
    field.value = answer.text;
    field.setAttribute('aria-labelledby', ui.promptId);
    const count = el(body, 'p', 'lab-counter');
    const list = el(body, 'fieldset', 'lab-rubric');
    el(list, 'legend', '', 'Check your explanation');
    const boxes = step.rubric.map((line, i) => {
      const label = el(list, 'label');
      const box = el(label, 'input');
      box.type = 'checkbox';
      box.checked = answer.ticks[i];
      markdown(el(label, 'span'), line, true);
      box.addEventListener('change', () => { answer.ticks[i] = box.checked; update(); });
      return box;
    });
    function update() {
      if (check(step, answer)) ui.finish('done');
      else ui.change();
    }
    field.addEventListener('input', () => { answer.text = field.value; update(); });
    return () => {
      const n = wordCount(answer.text);
      count.textContent = n + (n === 1 ? ' word' : ' words') + ' · 25 required';
      field.disabled = ui.closed();
      boxes.forEach(box => { box.disabled = ui.closed() || n < 25; });
    };
  }

  const headings = { guess: 'Make a prediction', input: 'Short answer', choice: 'Choose an answer',
    bits: 'Set the bits', grid: 'Fill the table', play: 'Explore the circuit', target: 'Set the outputs',
    mystery: 'Identify the gate', explain: 'Explain it back' };
  const titleOf = step => headings[step.type === 'circuit' ? step.mode : step.type];
  const optionGrade = step => step.type === 'choice' || (step.type === 'circuit' && step.mode === 'mystery');
  const limit = step => optionGrade(step) ? Math.min(5, step.options.length - 1) : 5;

  function makeCard(root, step, index, state, save, progress) {
    const id = 'lab-step-' + (index + 1);
    const card = el(root, 'section', 'lab-card');
    card.id = id;
    const heading = el(card, 'h3', 'lab-heading');
    heading.id = id + '-heading';
    card.setAttribute('aria-labelledby', heading.id);
    el(heading, 'span', 'lab-number', index + 1);
    el(heading, 'span', '', titleOf(step));
    const status = el(heading, 'small', 'lab-status');
    const prompt = el(card, 'div', 'lab-prompt');
    prompt.id = id + '-prompt';
    markdown(prompt, step.prompt);
    const body = el(card, 'div', 'lab-controls');
    const feedback = el(card, 'p', 'lab-feedback');
    feedback.tabIndex = -1;
    feedback.setAttribute('role', 'status');
    const detail = el(card, 'div', 'lab-detail');
    detail.hidden = true;

    const ui = { step, state, body, promptId: prompt.id, save, locked: true, change, submit, finish,
      closed: () => ui.locked || !!state.result };
    let paint;
    switch (step.type) {
      case 'guess':
      case 'choice': paint = choiceButtons(ui, body); break;
      case 'input': paint = inputField(ui); break;
      case 'bits':
      case 'grid': paint = binaryEditor(ui, step.type === 'grid'); break;
      case 'circuit': paint = circuitExercise(ui); break;
      case 'explain': paint = explainBack(ui); break;
    }

    function change() {
      delete state.mark;
      save();
      paint();
    }
    function finish(result) {
      if (ui.closed()) return;
      const hadFocus = body.contains(document.activeElement);
      state.result = result;
      delete state.mark;
      save();
      progress();
      if (hadFocus && !body.contains(document.activeElement)) feedback.focus({ preventScroll: true });
    }
    function submit(response) {
      if (ui.closed()) return;
      state.response = response;
      if (step.type === 'guess') return finish('done');
      if (check(step, response)) return finish('correct');
      state.failures++;
      if (optionGrade(step)) (state.rejected ??= []).push(response);
      feedback.classList.remove('lab-nudge');
      void feedback.offsetWidth;
      feedback.classList.add('lab-nudge');
      if (state.failures >= limit(step)) {
        if (step.mode === 'target') {
          const solution = combinations(step.inputs).map(bits => setting(step.inputs, bits)).find(v => check(step, v));
          state.solution = solution;
        }
        finish('revealed');
        return;
      }
      if (step.type === 'input') state.mark = true;
      if (step.type === 'bits' || step.type === 'grid') {
        state.mark = [...String(step.answer)].findIndex((bit, i) => response[i] !== bit);
      }
      if (step.mode === 'target') {
        const out = evalCircuit(step, response);
        state.mark = Object.keys(step.target).find(name => Number(step.target[name]) !== out[name]);
      }
      save();
      refresh(ui.locked);
      if (optionGrade(step)) body.querySelector('.lab-options button:enabled')?.focus({ preventScroll: true });
    }
    function refresh(locked) {
      ui.locked = locked;
      card.classList.toggle('lab-locked', locked);
      card.classList.toggle('lab-done', !!state.result);
      body.toggleAttribute('inert', locked);
      prompt.toggleAttribute('inert', locked);
      status.textContent = locked ? 'Locked' : state.result ? '✓ Done' : '';
      let msg = '';
      if (state.result === 'revealed') msg = 'No tries left. The correct answer is shown.';
      else if (state.result === 'correct') msg = 'Correct';
      else if (state.result === 'done') {
        msg = step.type === 'guess' ? 'Prediction saved.' : step.mode === 'play' ?
          'You visited every input setting.' : 'Explanation complete.';
      } else if (state.failures) {
        const left = limit(step) - state.failures;
        msg = 'Not yet. ' + left + (left === 1 ? ' try left.' : ' tries left.');
      }
      feedback.textContent = msg;
      feedback.classList.toggle('lab-success', !!state.result && state.result !== 'revealed');
      feedback.classList.toggle('lab-retry', !!msg && (!state.result || state.result === 'revealed'));
      const explanation = step.type === 'guess' ? step.reveal : step.explain;
      if (state.result && explanation && detail.hidden) {
        detail.hidden = false;
        markdown(detail, explanation);
      }
      paint();
    }
    return refresh;
  }

  function start() {
    const root = document.getElementById('lab');
    const steps = window.LAB;
    if (!root || !Array.isArray(steps) || !steps.length) return;
    const key = 'drn-lab:' + window.LAB_KEY;
    let stored;
    try { stored = JSON.parse(localStorage.getItem(key)); } catch { /* Storage may be unavailable. */ }
    const states = steps.map((_, i) => ({ failures: 0, ...stored?.steps?.[i] }));
    const xp = () => states.reduce((sum, s) => sum + (s.result ? 10 : 0) +
      (s.result === 'correct' && s.failures === 0 ? 5 : 0), 0);
    function save() {
      try { localStorage.setItem(key, JSON.stringify({ steps: states, xp: xp() })); }
      catch { /* Keep the current session usable if storage is full or disabled. */ }
    }
    root.replaceChildren();
    const bar = el(root, 'div', 'lab-bar');
    const count = el(bar, 'strong', 'lab-count');
    const nav = el(bar, 'nav', 'lab-progress');
    nav.setAttribute('aria-label', 'Lab steps');
    nav.style.setProperty('--lab-columns', Math.ceil(steps.length / Math.ceil(steps.length / 5)));
    const score = el(bar, 'span', 'lab-xp');
    const links = steps.map(() => el(nav, 'a'));
    const cards = steps.map((step, i) => makeCard(root, step, i, states[i], save, progress));
    function progress() {
      const n = states.filter(state => state.result).length;
      count.textContent = n + ' of ' + steps.length + ' complete';
      score.textContent = xp() + ' XP';
      let locked = false;
      cards.forEach((refresh, i) => {
        refresh(locked);
        const link = links[i], done = !!states[i].result;
        link.dataset.state = done ? 'done' : locked ? 'locked' : 'current';
        const label = 'Step ' + (i + 1) + ', ' + titleOf(steps[i]) + ', ' + link.dataset.state;
        link.title = label;
        link.setAttribute('aria-label', label);
        if (locked) {
          link.removeAttribute('href');
          link.setAttribute('aria-disabled', 'true');
        } else {
          link.href = '#lab-step-' + (i + 1);
          link.removeAttribute('aria-disabled');
        }
        if (!locked && !done) link.setAttribute('aria-current', 'step');
        else link.removeAttribute('aria-current');
        if (!done) locked = true;
      });
    }
    progress();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
