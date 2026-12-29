// Popularity is an editorial snapshot. Each list contains one publisher's
// stable portrayal IDs, most popular first. This never enters the fight model.
const order = {
  Marvel: [
    12, 8, 14, 26, 40, 2, 254, 20, 44, 6, // 1–10
    4, 30, 16, 262, 50, 56, 261, 28, 201, 36, // 11–20
    260, 150, 265, 22, 58, 266, 267, 32, 10, 18, // 21–30
    42, 279, 257, 269, 258, 34, 276, 271, 280, 208, // 31–40
    307, 273, 259, 166, 277, 60, 38, 263, 274, 168, // 41–50
    270, 202, 52, 54, 207, 156, 309, 268, 272, 281, // 51–60
    275, 250, 46, 203, 164, 180, 252, 188, 221, 76, // 61–70
    120, 310, 315, 24, 278, 206, 48, 308, 264, 176, // 71–80
    327, 138, 321, 313, 314, 209, 96, 216, 311, 66, // 81–90
    215, 320, 75, 152, 136, 217, 128, 192, 94, 318, // 91–100
    319, 90, 322, 196, 64, 134, 317, 323, 88, 194, // 101–110
    130, 326, 158, 148, 328, 256, 324, 140, 325, 126, // 111–120
    205, 86, 210, 204, 211, 62, 212, 214, 114, 74, // 121–130
    213, 223, 92, 82, 316, 98, 182, 224, 178, 172, // 131–140
    80, 122, 312, 68, 190, 78, 222, 73, 70, 162, // 141–150
    154, 72, 116, 219, 220, 102, 170, 186, 160, 110, // 151–160
    174, 146, 142, 184, 118, 218, 84, 124, 144, 100, // 161–170
    132, 104, 106, 108, 112, // 171–175
  ],
  DC: [
    11, 1, 3, 282, 19, 330, 45, 346, 13, 17, // 1–10
    23, 21, 15, 31, 167, 43, 29, 37, 55, 286, // 11–20
    5, 35, 39, 47, 27, 9, 283, 25, 285, 284, // 21–30
    165, 345, 129, 292, 295, 294, 7, 49, 101, 337, // 31–40
    291, 99, 293, 51, 81, 329, 85, 333, 117, 53, // 41–50
    103, 298, 139, 77, 225, 143, 41, 227, 287, 127, // 51–60
    290, 33, 230, 187, 137, 334, 335, 289, 348, 191, // 61–70
    299, 301, 135, 248, 141, 69, 304, 300, 297, 233, // 71–80
    177, 226, 296, 87, 255, 338, 57, 340, 155, 302, // 81–90
    95, 288, 303, 343, 59, 229, 131, 228, 185, 189, // 91–100
    247, 198, 341, 169, 305, 342, 171, 179, 91, 123, // 101–110
    119, 173, 181, 236, 93, 251, 237, 61, 349, 183, // 111–120
    151, 200, 147, 344, 63, 159, 157, 306, 332, 331, // 121–130
    89, 347, 339, 239, 125, 97, 245, 231, 336, 121, // 131–140
    199, 350, 240, 145, 149, 232, 111, 71, 246, 67, // 141–150
    105, 175, 113, 238, 234, 79, 193, 235, 241, 253, // 151–160
    197, 244, 243, 249, 161, 83, 195, 109, 65, 115, // 161–170
    107, 133, 153, 163, 242, // 171–175
  ],
}

const places = new Map(Object.values(order).flatMap((ids) => ids.map((id, i) => [id, i + 1])))
export const popularityRank = (c) => places.get(c.id)

export const popularityNotes = {
  Marvel: {
    rationale: "Peter Parker won all four CBR reader polls in the comparison and led YouGov’s survey of Stan Lee creations. CBR readers favored Steve Rogers over Logan, but Wolverine’s runner-up finishes in two other fan rankings and his film audience give him a narrow edge here. Doctor Doom leads the villains on the strength of repeated reader support.",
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
    rationale: "Batman led both CBR reader polls and Ranker’s hero vote. Wonder Woman’s broad appeal and Joker’s lead among Gotham villains put them just ahead of Nightwing, a perennial reader favorite. Barry Allen edges Wally West here because of his nine seasons on TV and stronger Ranker showing. Wally led Barry in both CBR polls.",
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
