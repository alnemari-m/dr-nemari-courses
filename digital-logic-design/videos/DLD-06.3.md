---
title: Recognizing a prime implicant
part: true
code: DLD-06.3
course: Digital Logic Design
lecture: 6
lecture_title: Logic minimization
idea: A group of ones and optional don’t-cares is prime when no larger valid group contains it.
youtube: ''
prev: DLD-06.2
next: DLD-06.4
tries:
- code: Question 1 of 5
  q: 'A parcel sorter has a three-bit route code, with its divert output on for codes 0, 1, 2 and 6, unspecified for code 3, and off for all other codes. On the Karnaugh map a technician marks three groups, $\{0,1,2,3\}$, $\{2,6\}$ and $\{0,2\}$. How many of the three marked groups are prime implicants?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'For each marked group, try to find a larger legal group that contains every one of its cells. Start with $\{0,1,2,3\}$. These are all the words with a leading zero, from $000$ through $011$. Code 3 can join because its output is unspecified. Enlarging this four-cell group on a three-input map would take all eight cells, including code 4, where the divert output must be off. The four-cell group is prime.


    Next write 2 and 6 as $010$ and $110$. The first bit already varies. To free the middle bit, the group would have to include $000$ and $100$, but $100$ is code 4. To free the last bit, it would have to include $011$ and $111$, but $111$ is code 7, another required zero. The pair is prime too.


    The remaining pair $\{0,2\}$ lies entirely inside the marked four-cell group. It can grow, so the total is **2** prime groups. Counting only the four-cell group gives 1 and misses what “prime” means. A group can be smaller than its neighbor and still have no legal way to expand. In a sorter, the pair covering codes 2 and 6 lets one gate recognize both routes even though code 6 falls outside the four-cell group.

    '
- code: Question 2 of 5
  q: 'A parts bin has a three-bit selection map with ones at unsigned codes $0,3,7$ and zeros everywhere else. The technician circles code $0$ alone, even though $3$ and $7$ form a pair elsewhere. Is the single cell at $0$ a prime implicant? Enter yes or no.

    '
  answer: 'yes'
  accept:
    text:
    - 'yes'
  explain: 'Start with code zero as the word $000$. Try to grow its single cell by freeing each input in turn. Changing the lowest bit adds $001$, changing the middle bit adds $010$, and changing the highest bit adds $100$. Their decimal codes are one, two and four. Each is a required zero, so every possible first step toward a bigger group fails. The answer is **yes**.


    Any rectangle containing $000$ and another cell would have to let at least one input vary. It would then include the neighbor obtained by changing just that input, one of the three blocked cells above. The pair $011,111$ does show that a larger group exists on this map. Answering no on that basis skips the containment test. Neither cell of that pair is $000$, so the pair gives no way to remove a literal from the term for code zero.

    '
- code: Question 3 of 5
  q: 'A three-bit gauge has ones at unsigned rows $2,3,6$ and zeros elsewhere. Its designer may change exactly one zero to a don''t-care. Which row could the designer change to make the group $\{2,3\}$ cease to be prime? Enter the exact decimal row index.

    '
  answer: '7'
  accept:
    num: 7
  explain: 'Rows two and three are $010$ and $011$. Their group already ignores the last bit. To expand it by freeing the leading bit, you need both $110$ and $111$, or rows six and seven. Six is already a one. Changing row **7** to a don''t-care supplies the other cell, making a legal four-cell group that contains the original pair. The existence of that larger group settles the prime test.


    Check the other expansion direction to see why the choice is unique. Freeing the middle bit would require $000$ and $001$, both currently required zeros. Changing just one of them still leaves the other blocking the enlargement. Row one can look attractive because $001$ touches $011$ on the map. Adding one neighboring cell would make a group of three. To enlarge a pair along a new bit, you need a neighbor for each of its two original cells.

    '
- code: Question 4 of 5
  q: 'A controller needs ones at four-bit rows $8$ through $11$. You may mark each other row as a required zero or a don''t-care. What is the smallest number of rows you must mark zero to make the group $\{8,9,10,11\}$ prime? Enter the exact decimal row count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'The group covers every word starting with $10$. The last two inputs already vary freely. If you drop the leading-bit test, you add all four words starting with $00$. At least one of those rows must be zero to block this move. If you drop the second-bit test, you add the four words starting with $11$. You need a zero among those as well. The two sets share no row, so a single zero cannot block both moves.


    Try marking just $0000$ and $1100$ as zeros and leaving every other optional row unspecified. Each of the two possible eight-cell enlargements now contains a zero. The only still larger group is the whole map, which contains both. That proves **2** zeros suffice. Marking all four cells along each proposed extension would also block it. One forbidden cell anywhere inside a rectangle already rules out the entire rectangle.

    '
- code: Question 5 of 5
  q: 'A fixture map has ones at four-bit rows $0,1,4,5,6,7,12,13,14,15$ and zeros elsewhere, using unsigned row numbers. Two different prime groups contain both rows $4$ and $5$. How many cells belong to the smaller of those two prime groups? Enter the exact decimal cell count.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Write four and five as $0100$ and $0101$. Their last bit already varies. Free the second bit from the left and you add $0000$ and $0001$. This gives the four-cell group $\{0,1,4,5\}$. Try to free its leading bit and you would include row eight, a zero. Try to free its third bit and you would include row two, another zero. The four-cell group is prime.


    A different choice is to keep the second bit high. All eight words with that bit high appear on the list. This eight-cell group contains rows four and five and can grow only to the whole map, which includes zeros. The smaller prime therefore contains **4** cells. An answer of two counts the shared starting pair. That pair can grow in multiple directions, which is precisely why it fails the test for being prime itself.

    '
---

How can you tell whether a map group has grown as far as it can? Start with the cells it already covers. Try dropping each fixed input test in turn. A dropped test doubles the group by adding a matching set of cells across that input. If every such move includes a required zero, no larger legal rectangle can contain your group.

An **implicant** is a product that covers no required zero. When grouping a map to cover its ones, choose groups that include at least one required one. A **prime implicant** is an implicant whose group fits inside no larger legal group. The word “contains” matters here. To show that your group can grow, the proposed rectangle has to keep every cell you started with.

On a three-input map, suppose rows $0,4,5,7$ are ones, row $6$ is a don't-care and all other rows are zeros. Examine the pair $0,4$, or $000,100$. The leading bit already varies, leaving the two low bits fixed at zero. Free the middle bit and the pair needs rows $2,6$ as well. Row $6$ is available, but row $2$ must be zero. Free the last bit instead and the pair needs rows $1,5$. Row $1$ blocks that move. The original pair is prime.

**Where it breaks.** There is also a legal four-cell group covering rows $4$ through $7$. Its size might tempt you to discard the pair as too small to be prime. Look for row $0$ in the larger group. It is missing, so this group cannot be an enlargement of the pair.

**Remember**

- Keep all the original cells when testing a proposed enlargement.
- Try freeing each fixed input and inspect every added cell.
- A small prime group can overlap a larger prime group.
