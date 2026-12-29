// Popularity is an editorial snapshot. Each list contains one publisher's
// stable portrayal IDs, most popular first. This never enters the fight model.
const order = {
  Marvel: [
    12, 8, 14, 26, 40, 2, 254, 20, 44, 6, // 1–10
    4, 30, 16, 262, 50, 56, 261, 28, 201, 36, // 11–20
    260, 150, 265, 22, 58, 266, 267, 32, 10, 18, // 21–30
    42, 279, 257, 269, 258, 34, 276, 271, 280, 208, // 31–40
    307, 273, 259, 166, 277, 60, 38, 366, 263, 274, // 41–50
    168, 357, 270, 369, 202, 52, 54, 207, 156, 309, // 51–60
    368, 268, 272, 281, 275, 367, 250, 46, 203, 351, // 61–70
    164, 180, 252, 370, 188, 221, 76, 120, 310, 315, // 71–80
    24, 278, 353, 206, 371, 48, 308, 264, 176, 373, // 81–90
    327, 138, 374, 321, 372, 313, 375, 314, 209, 96, // 91–100
    355, 216, 311, 66, 215, 320, 75, 152, 136, 217, // 101–110
    128, 192, 94, 356, 318, 319, 90, 322, 354, 196, // 111–120
    64, 134, 317, 323, 88, 194, 130, 326, 158, 148, // 121–130
    328, 363, 256, 324, 140, 325, 126, 205, 86, 210, // 131–140
    204, 211, 62, 352, 212, 214, 364, 114, 74, 213, // 141–150
    361, 223, 92, 82, 316, 98, 182, 224, 178, 172, // 151–160
    80, 122, 312, 68, 190, 360, 78, 222, 73, 359, // 161–170
    70, 162, 154, 72, 116, 219, 358, 220, 102, 362, // 171–180
    170, 186, 160, 110, 174, 146, 142, 184, 118, 218, // 181–190
    84, 124, 144, 365, 100, 132, 104, 106, 108, 112, // 191–200
  ],
  DC: [
    11, 1, 3, 282, 19, 330, 45, 346, 13, 17, // 1–10
    23, 21, 15, 31, 167, 43, 29, 37, 55, 286, // 11–20
    5, 35, 39, 47, 27, 9, 283, 25, 285, 284, // 21–30
    165, 345, 129, 292, 295, 294, 7, 49, 101, 337, // 31–40
    291, 99, 293, 51, 81, 329, 85, 333, 117, 53, // 41–50
    103, 298, 380, 139, 77, 225, 143, 41, 392, 227, // 51–60
    287, 127, 290, 33, 383, 230, 187, 390, 137, 334, // 61–70
    393, 335, 289, 348, 398, 191, 299, 301, 376, 135, // 71–80
    248, 141, 69, 304, 397, 300, 297, 394, 233, 177, // 81–90
    226, 395, 296, 87, 255, 396, 338, 57, 340, 155, // 91–100
    302, 95, 288, 303, 343, 59, 229, 131, 399, 228, // 101–110
    386, 185, 382, 189, 247, 198, 341, 378, 169, 305, // 111–120
    342, 171, 179, 91, 123, 119, 173, 181, 236, 93, // 121–130
    251, 237, 61, 349, 183, 151, 200, 389, 147, 344, // 131–140
    63, 400, 159, 157, 306, 381, 332, 331, 388, 89, // 141–150
    347, 339, 239, 125, 97, 245, 377, 231, 336, 121, // 151–160
    199, 350, 240, 145, 149, 379, 232, 111, 71, 246, // 161–170
    67, 105, 175, 113, 238, 234, 79, 193, 235, 241, // 171–180
    253, 385, 197, 384, 244, 243, 387, 249, 161, 83, // 181–190
    195, 109, 65, 115, 107, 391, 133, 153, 163, 242, // 191–200
  ],
}

const places = new Map(Object.values(order).flatMap((ids) => ids.map((id, i) => [id, i + 1])))
export const popularityRank = (c) => places.get(c.id)

export const popularityNotes = {
  Marvel: {
    rationale: "Spider-Man won all four CBR reader polls we checked. Peter also came first when YouGov asked about Stan Lee’s characters. The harder call was second place. CBR readers preferred Captain America, but Wolverine finished second in two other fan polls and has a big following from the movies. Doctor Doom was the most consistent favorite among the villains.",
    sources: [
      {
        label: "Four CBR reader polls · 2011–2023",
        url: "https://www.citebd.org/sites/default/files/2026-11/memoire-m2-s.-jacotin-diff-jake-atone.pdf#page=156",
        note: "Sébastien Jacotin’s Appendix A shows Spider-Man first and Captain America second across four polls. Daredevil and Doctor Doom made the top eight every time.",
      },
      {
        label: "CBR’s 2015 results via Vertigology",
        url: "https://vertigology.net/2015/11/10/top-50-dc-characters-top-50-marvel-characters-as-voted-on-by-comic-book-resources-readers/",
        note: "Readers ranked Peter Parker first and Miles Morales 48th. Carol Danvers as Captain Marvel placed 17th and Kamala Khan as Ms. Marvel placed 27th.",
      },
      {
        label: "YouGov · Favorite Stan Lee creations",
        url: "https://yougov.com/en-us/articles/21916-stan-lee-marvel-dc-comics-characters-spiderman",
        note: "In 2018, 22% of Americans chose Spider-Man as their favorite Stan Lee creation. Iron Man followed at 9%, Hulk at 8% and Thor at 7%.",
      },
      {
        label: "Ranker · Marvel comics heroes",
        url: "https://www.ranker.com/crowdranked-list/top-marvel-comics-superheroes",
        note: "Spider-Man led Wolverine, Thor and Iron Man in this open fan vote when reviewed. The order can change as readers vote.",
      },
      {
        label: "Marvel Comics community · Heroes",
        url: "https://www.reddit.com/r/marvelcomics/comments/1n97sd9/top_100_best_heroes_voted_by_the_community/",
        note: "In the 2025 Reddit community vote, Peter Parker and Wolverine led. Readers picked Johnny Blaze 16th, Nova 32nd and Beta Ray Bill 61st.",
      },
      {
        label: "Marvel Comics community · Villains",
        url: "https://www.reddit.com/r/marvelcomics/comments/1rkpzs8/top_100_best_villains_voted_by_the_community/",
        note: "Doctor Doom, Magneto and Green Goblin led the 2026 Reddit vote. Mister Sinister placed 16th, Annihilus 17th and Mysterio 27th.",
      },
      {
        label: "ICv2 · 2025 comic shop sales",
        url: "https://icv2.com/articles/markets/view/61475/top-50-comics-full-year-2025",
        note: "In ComicHub’s sample of shops, Deadpool/Batman #1 led unit sales. Ultimate Wolverine #1, Amazing Spider-Man #1 and One World Under Doom #1 made the top 35.",
      },
      {
        label: "Disney · 2024 box office",
        url: "https://thewaltdisneycompany.com/news/walt-disney-studios-2024-box-office/",
        note: "Disney reports $1.34 billion worldwide for Deadpool & Wolverine, evidence of the pair’s reach beyond comics.",
      },
    ],
  },
  DC: {
    rationale: "Batman won both CBR reader polls and Ranker’s vote for favorite hero. Nightwing did well with comic readers, but we think Wonder Woman and the Joker are a little better known outside the comics. The two Flashes were a close call. CBR readers picked Wally twice. We went with Barry after nine seasons on TV and a stronger showing on Ranker.",
    sources: [
      {
        label: "CBR’s 2023 reader poll",
        url: "https://www.cbr.com/2023-top-100-dc-and-marvel-characters-of-all-time-master-list/",
        note: "Batman, Superman and Nightwing led the DC list. Hal Jordan placed fifth, Wally West sixth, Barry Allen seventh and John Stewart 31st.",
      },
      {
        label: "Vertigology’s recap of CBR’s 2015 poll",
        url: "https://vertigology.net/2015/11/10/top-50-dc-characters-top-50-marvel-characters-as-voted-on-by-comic-book-resources-readers/",
        note: "The same three characters led in 2015. Tim Drake finished 17th, Jason Todd 29th and John Stewart 49th.",
      },
      {
        label: "Echelon Insights’ superhero survey",
        url: "https://echeloninsights.com/wp-content/uploads/May-2022-Omnibus-Movies.pdf#page=3",
        note: "In May 2022, 1,020 likely U.S. voters could pick up to three favorites. Superman, Batman and Wonder Woman led the field.",
      },
      {
        label: "YouGov’s Batman villain poll",
        url: "https://yougov.com/en-us/articles/22738-americas-favorite-batman-battle",
        note: "Among U.S. adults familiar with Batman in March 2019, 37% picked Joker as their favorite villain. Catwoman and Penguin followed.",
      },
      {
        label: "Ranker’s DC heroes vote",
        url: "https://www.ranker.com/crowdranked-list/best-dc-comics-heroes",
        note: "Voters ranked Batman and Superman first and second, with Barry Allen third and Wally West eighth. The list changes as fans vote.",
      },
      {
        label: "Ranker’s DC villains vote",
        url: "https://www.ranker.com/list/best-dc-villains-and-dc-comics-enemies/all-enemies-and-supervillains",
        note: "Joker, Lex Luthor and Darkseid led this fan vote. Deathstroke, Bane and Sinestro also reached the top six.",
      },
      {
        label: "DC looks back at The Flash",
        url: "https://www.dc.com/blog/2023/05/26/how-the-flash-changed-superhero-television-and-captured-our-hearts",
        note: "DC’s 2023 finale retrospective follows Barry Allen through nine seasons as the TV series’ lead.",
      },
      {
        label: "DC announces Batman/Static Beyond",
        url: "https://www.dc.com/blog/2025-08-13/dc-announces-batman-static-beyond",
        note: "DC paired Terry McGinnis and Virgil Hawkins in a 2025 miniseries after both built followings in animation.",
      },
    ],
  },
}
