import axios from "axios"
import Card from "./Card"
import { useEffect, useState } from "react"

const gameObj = {
    "count": 898017,
    "next": "https://api.rawg.io/api/games?key=23bbe765fbe640c192d18e1f6c5987d3&page=2&page_size=1",
    "previous": null,
    "results": [
        {
            "id": 3498,
            "slug": "grand-theft-auto-v",
            "name": "Grand Theft Auto V",
            "released": "2013-09-17",
            "tba": false,
            "background_image": "https://media.rawg.io/media/games/20a/20aa03a10cda45239fe22d035c0ebe64.jpg",
            "rating": 4.47,
            "rating_top": 5,
            "ratings": [
                {
                    "id": 5,
                    "title": "exceptional",
                    "count": 4414,
                    "percent": 59.07
                },
                {
                    "id": 4,
                    "title": "recommended",
                    "count": 2442,
                    "percent": 32.68
                },
                {
                    "id": 3,
                    "title": "meh",
                    "count": 471,
                    "percent": 6.3
                },
                {
                    "id": 1,
                    "title": "skip",
                    "count": 145,
                    "percent": 1.94
                }
            ],
            "ratings_count": 7349,
            "reviews_text_count": 71,
            "added": 22513,
            "added_by_status": {
                "yet": 557,
                "owned": 12866,
                "beaten": 6471,
                "toplay": 652,
                "dropped": 1190,
                "playing": 777
            },
            "metacritic": 92,
            "playtime": 74,
            "suggestions_count": 446,
            "updated": "2026-03-13T21:47:21",
            "user_game": null,
            "reviews_count": 7472,
            "saturated_color": "0f0f0f",
            "dominant_color": "0f0f0f",
            "platforms": [
                {
                    "platform": {
                        "id": 187,
                        "name": "PlayStation 5",
                        "slug": "playstation5",
                        "image": null,
                        "year_end": null,
                        "year_start": 2020,
                        "games_count": 1444,
                        "image_background": "https://media.rawg.io/media/games/840/8408ad3811289a6a5830cae60fb0b62a.jpg"
                    },
                    "released_at": "2013-09-17",
                    "requirements_en": null,
                    "requirements_ru": null
                },
                {
                    "platform": {
                        "id": 186,
                        "name": "Xbox Series S/X",
                        "slug": "xbox-series-x",
                        "image": null,
                        "year_end": null,
                        "year_start": 2020,
                        "games_count": 1233,
                        "image_background": "https://media.rawg.io/media/games/9f1/9f1891779cb20f44de93cef33b067e50.jpg"
                    },
                    "released_at": "2013-09-17",
                    "requirements_en": null,
                    "requirements_ru": null
                },
                {
                    "platform": {
                        "id": 16,
                        "name": "PlayStation 3",
                        "slug": "playstation3",
                        "image": null,
                        "year_end": null,
                        "year_start": null,
                        "games_count": 3164,
                        "image_background": "https://media.rawg.io/media/games/bc0/bc06a29ceac58652b684deefe7d56099.jpg"
                    },
                    "released_at": "2013-09-17",
                    "requirements_en": null,
                    "requirements_ru": null
                },
                {
                    "platform": {
                        "id": 4,
                        "name": "PC",
                        "slug": "pc",
                        "image": null,
                        "year_end": null,
                        "year_start": null,
                        "games_count": 560504,
                        "image_background": "https://media.rawg.io/media/games/d82/d82990b9c67ba0d2d09d4e6fa88885a7.jpg"
                    },
                    "released_at": "2013-09-17",
                    "requirements_en": {
                        "minimum": "Minimum:OS: Windows 10 64 Bit, Windows 8.1 64 Bit, Windows 8 64 Bit, Windows 7 64 Bit Service Pack 1, Windows Vista 64 Bit Service Pack 2* (*NVIDIA video card recommended if running Vista OS)Processor: Intel Core 2 Quad CPU Q6600 @ 2.40GHz (4 CPUs) / AMD Phenom 9850 Quad-Core Processor (4 CPUs) @ 2.5GHzMemory: 4 GB RAMGraphics: NVIDIA 9800 GT 1GB / AMD HD 4870 1GB (DX 10, 10.1, 11)Storage: 72 GB available spaceSound Card: 100% DirectX 10 compatibleAdditional Notes: Over time downloadable content and programming changes will change the system requirements for this game.  Please refer to your hardware manufacturer and www.rockstargames.com/support for current compatibility information. Some system components such as mobile chipsets, integrated, and AGP graphics cards may be incompatible. Unlisted specifications may not be supported by publisher.     Other requirements:  Installation and online play requires log-in to Rockstar Games Social Club (13+) network; internet connection required for activation, online play, and periodic entitlement verification; software installations required including Rockstar Games Social Club platform, DirectX , Chromium, and Microsoft Visual C++ 2008 sp1 Redistributable Package, and authentication software that recognizes certain hardware attributes for entitlement, digital rights management, system, and other support purposes.     SINGLE USE SERIAL CODE REGISTRATION VIA INTERNET REQUIRED; REGISTRATION IS LIMITED TO ONE ROCKSTAR GAMES SOCIAL CLUB ACCOUNT (13+) PER SERIAL CODE; ONLY ONE PC LOG-IN ALLOWED PER SOCIAL CLUB ACCOUNT AT ANY TIME; SERIAL CODE(S) ARE NON-TRANSFERABLE ONCE USED; SOCIAL CLUB ACCOUNTS ARE NON-TRANSFERABLE.  Partner Requirements:  Please check the terms of service of this site before purchasing this software.",
                        "recommended": "Recommended:OS: Windows 10 64 Bit, Windows 8.1 64 Bit, Windows 8 64 Bit, Windows 7 64 Bit Service Pack 1Processor: Intel Core i5 3470 @ 3.2GHz (4 CPUs) / AMD X8 FX-8350 @ 4GHz (8 CPUs)Memory: 8 GB RAMGraphics: NVIDIA GTX 660 2GB / AMD HD 7870 2GBStorage: 72 GB available spaceSound Card: 100% DirectX 10 compatibleAdditional Notes:"
                    },
                    "requirements_ru": null
                },
                {
                    "platform": {
                        "id": 18,
                        "name": "PlayStation 4",
                        "slug": "playstation4",
                        "image": null,
                        "year_end": null,
                        "year_start": null,
                        "games_count": 6978,
                        "image_background": "https://media.rawg.io/media/games/7cf/7cfc9220b401b7a300e409e539c9afd5.jpg"
                    },
                    "released_at": "2013-09-17",
                    "requirements_en": null,
                    "requirements_ru": null
                },
                {
                    "platform": {
                        "id": 14,
                        "name": "Xbox 360",
                        "slug": "xbox360",
                        "image": null,
                        "year_end": null,
                        "year_start": null,
                        "games_count": 2809,
                        "image_background": "https://media.rawg.io/media/games/562/562553814dd54e001a541e4ee83a591c.jpg"
                    },
                    "released_at": "2013-09-17",
                    "requirements_en": null,
                    "requirements_ru": null
                },
                {
                    "platform": {
                        "id": 1,
                        "name": "Xbox One",
                        "slug": "xbox-one",
                        "image": null,
                        "year_end": null,
                        "year_start": null,
                        "games_count": 5730,
                        "image_background": "https://media.rawg.io/media/games/8cc/8cce7c0e99dcc43d66c8efd42f9d03e3.jpg"
                    },
                    "released_at": "2013-09-17",
                    "requirements_en": null,
                    "requirements_ru": null
                }
            ],
            "parent_platforms": [
                {
                    "platform": {
                        "id": 1,
                        "name": "PC",
                        "slug": "pc"
                    }
                },
                {
                    "platform": {
                        "id": 2,
                        "name": "PlayStation",
                        "slug": "playstation"
                    }
                },
                {
                    "platform": {
                        "id": 3,
                        "name": "Xbox",
                        "slug": "xbox"
                    }
                }
            ],
            "genres": [
                {
                    "id": 4,
                    "name": "Action",
                    "slug": "action",
                    "games_count": 191500,
                    "image_background": "https://media.rawg.io/media/games/4be/4be6a6ad0364751a96229c56bf69be59.jpg"
                }
            ],
            "stores": [
                {
                    "id": 290376,
                    "store": {
                        "id": 1,
                        "name": "Steam",
                        "slug": "steam",
                        "domain": "store.steampowered.com",
                        "games_count": 123243,
                        "image_background": "https://media.rawg.io/media/games/26d/26d4437715bee60138dab4a7c8c59c92.jpg"
                    }
                },
                {
                    "id": 290375,
                    "store": {
                        "id": 3,
                        "name": "PlayStation Store",
                        "slug": "playstation-store",
                        "domain": "store.playstation.com",
                        "games_count": 8074,
                        "image_background": "https://media.rawg.io/media/games/b7d/b7d3f1715fa8381a4e780173a197a615.jpg"
                    }
                },
                {
                    "id": 438095,
                    "store": {
                        "id": 11,
                        "name": "Epic Games",
                        "slug": "epic-games",
                        "domain": "epicgames.com",
                        "games_count": 1447,
                        "image_background": "https://media.rawg.io/media/games/26d/26d4437715bee60138dab4a7c8c59c92.jpg"
                    }
                },
                {
                    "id": 290377,
                    "store": {
                        "id": 7,
                        "name": "Xbox 360 Store",
                        "slug": "xbox360",
                        "domain": "marketplace.xbox.com",
                        "games_count": 1915,
                        "image_background": "https://media.rawg.io/media/games/bc0/bc06a29ceac58652b684deefe7d56099.jpg"
                    }
                },
                {
                    "id": 290378,
                    "store": {
                        "id": 2,
                        "name": "Xbox Store",
                        "slug": "xbox-store",
                        "domain": "microsoft.com",
                        "games_count": 4937,
                        "image_background": "https://media.rawg.io/media/games/587/587588c64afbff80e6f444eb2e46f9da.jpg"
                    }
                }
            ],
            "clip": null,
            "tags": [
                {
                    "id": 31,
                    "name": "Singleplayer",
                    "slug": "singleplayer",
                    "language": "eng",
                    "games_count": 250805,
                    "image_background": "https://media.rawg.io/media/games/310/3106b0e012271c5ffb16497b070be739.jpg"
                },
                {
                    "id": 40847,
                    "name": "Steam Achievements",
                    "slug": "steam-achievements",
                    "language": "eng",
                    "games_count": 51707,
                    "image_background": "https://media.rawg.io/media/games/736/73619bd336c894d6941d926bfd563946.jpg"
                },
                {
                    "id": 7,
                    "name": "Multiplayer",
                    "slug": "multiplayer",
                    "language": "eng",
                    "games_count": 42548,
                    "image_background": "https://media.rawg.io/media/games/511/5118aff5091cb3efec399c808f8c598f.jpg"
                },
                {
                    "id": 40836,
                    "name": "Full controller support",
                    "slug": "full-controller-support",
                    "language": "eng",
                    "games_count": 24141,
                    "image_background": "https://media.rawg.io/media/games/d58/d588947d4286e7b5e0e12e1bea7d9844.jpg"
                },
                {
                    "id": 13,
                    "name": "Atmospheric",
                    "slug": "atmospheric",
                    "language": "eng",
                    "games_count": 39705,
                    "image_background": "https://media.rawg.io/media/games/d82/d82990b9c67ba0d2d09d4e6fa88885a7.jpg"
                },
                {
                    "id": 42,
                    "name": "Great Soundtrack",
                    "slug": "great-soundtrack",
                    "language": "eng",
                    "games_count": 3450,
                    "image_background": "https://media.rawg.io/media/games/587/587588c64afbff80e6f444eb2e46f9da.jpg"
                },
                {
                    "id": 24,
                    "name": "RPG",
                    "slug": "rpg",
                    "language": "eng",
                    "games_count": 26618,
                    "image_background": "https://media.rawg.io/media/games/e6d/e6de699bd788497f4b52e2f41f9698f2.jpg"
                },
                {
                    "id": 18,
                    "name": "Co-op",
                    "slug": "co-op",
                    "language": "eng",
                    "games_count": 14389,
                    "image_background": "https://media.rawg.io/media/games/15c/15c95a4915f88a3e89c821526afe05fc.jpg"
                },
                {
                    "id": 36,
                    "name": "Open World",
                    "slug": "open-world",
                    "language": "eng",
                    "games_count": 9264,
                    "image_background": "https://media.rawg.io/media/games/d69/d69810315bd7e226ea2d21f9156af629.jpg"
                },
                {
                    "id": 411,
                    "name": "cooperative",
                    "slug": "cooperative",
                    "language": "eng",
                    "games_count": 6587,
                    "image_background": "https://media.rawg.io/media/games/4a0/4a0a1316102366260e6f38fd2a9cfdce.jpg"
                },
                {
                    "id": 8,
                    "name": "First-Person",
                    "slug": "first-person",
                    "language": "eng",
                    "games_count": 37392,
                    "image_background": "https://media.rawg.io/media/games/511/5118aff5091cb3efec399c808f8c598f.jpg"
                },
                {
                    "id": 149,
                    "name": "Third Person",
                    "slug": "third-person",
                    "language": "eng",
                    "games_count": 14711,
                    "image_background": "https://media.rawg.io/media/games/da1/da1b267764d77221f07a4386b6548e5a.jpg"
                },
                {
                    "id": 4,
                    "name": "Funny",
                    "slug": "funny",
                    "language": "eng",
                    "games_count": 28842,
                    "image_background": "https://media.rawg.io/media/games/8cc/8cce7c0e99dcc43d66c8efd42f9d03e3.jpg"
                },
                {
                    "id": 37,
                    "name": "Sandbox",
                    "slug": "sandbox",
                    "language": "eng",
                    "games_count": 8513,
                    "image_background": "https://media.rawg.io/media/games/849/849414b978db37d4563ff9e4b0d3a787.jpg"
                },
                {
                    "id": 123,
                    "name": "Comedy",
                    "slug": "comedy",
                    "language": "eng",
                    "games_count": 14864,
                    "image_background": "https://media.rawg.io/media/games/c6b/c6bfece1daf8d06bc0a60632ac78e5bf.jpg"
                },
                {
                    "id": 150,
                    "name": "Third-Person Shooter",
                    "slug": "third-person-shooter",
                    "language": "eng",
                    "games_count": 4167,
                    "image_background": "https://media.rawg.io/media/games/021/021c4e21a1824d2526f925eff6324653.jpg"
                },
                {
                    "id": 62,
                    "name": "Moddable",
                    "slug": "moddable",
                    "language": "eng",
                    "games_count": 1136,
                    "image_background": "https://media.rawg.io/media/games/d58/d588947d4286e7b5e0e12e1bea7d9844.jpg"
                },
                {
                    "id": 144,
                    "name": "Crime",
                    "slug": "crime",
                    "language": "eng",
                    "games_count": 3269,
                    "image_background": "https://media.rawg.io/media/games/6cc/6cc68fa183b905ac9d85efb9797776f6.jpg"
                },
                {
                    "id": 62349,
                    "name": "vr mod",
                    "slug": "vr-mod",
                    "language": "eng",
                    "games_count": 17,
                    "image_background": "https://media.rawg.io/media/screenshots/1bb/1bb3f78f0fe43b5d5ca2f3da5b638840.jpg"
                }
            ],
            "esrb_rating": {
                "id": 4,
                "name": "Mature",
                "slug": "mature"
            },
            "short_screenshots": [
                {
                    "id": -1,
                    "image": "https://media.rawg.io/media/games/20a/20aa03a10cda45239fe22d035c0ebe64.jpg"
                },
                {
                    "id": 1827221,
                    "image": "https://media.rawg.io/media/screenshots/a7c/a7c43871a54bed6573a6a429451564ef.jpg"
                },
                {
                    "id": 1827222,
                    "image": "https://media.rawg.io/media/screenshots/cf4/cf4367daf6a1e33684bf19adb02d16d6.jpg"
                },
                {
                    "id": 1827223,
                    "image": "https://media.rawg.io/media/screenshots/f95/f9518b1d99210c0cae21fc09e95b4e31.jpg"
                },
                {
                    "id": 1827225,
                    "image": "https://media.rawg.io/media/screenshots/a5c/a5c95ea539c87d5f538763e16e18fb99.jpg"
                },
                {
                    "id": 1827226,
                    "image": "https://media.rawg.io/media/screenshots/a7e/a7e990bc574f4d34e03b5926361d1ee7.jpg"
                },
                {
                    "id": 1827227,
                    "image": "https://media.rawg.io/media/screenshots/592/592e2501d8734b802b2a34fee2df59fa.jpg"
                }
            ]
        }
    ],
    "seo_title": "All Games",
    "seo_description": "",
    "seo_keywords": "",
    "seo_h1": "All Games",
    "noindex": false,
    "nofollow": false,
    "description": "",
    "filters": {
        "years": [
            {
                "from": 2020,
                "to": 2026,
                "filter": "2020-01-01,2026-12-31",
                "decade": 2020,
                "years": [
                    {
                        "year": 2026,
                        "count": 297,
                        "nofollow": false
                    },
                    {
                        "year": 2025,
                        "count": 17917,
                        "nofollow": false
                    },
                    {
                        "year": 2024,
                        "count": 17581,
                        "nofollow": false
                    },
                    {
                        "year": 2023,
                        "count": 62005,
                        "nofollow": false
                    },
                    {
                        "year": 2022,
                        "count": 168193,
                        "nofollow": false
                    },
                    {
                        "year": 2021,
                        "count": 158718,
                        "nofollow": false
                    },
                    {
                        "year": 2020,
                        "count": 121376,
                        "nofollow": false
                    }
                ],
                "nofollow": true,
                "count": 546087
            },
            {
                "from": 2010,
                "to": 2019,
                "filter": "2010-01-01,2019-12-31",
                "decade": 2010,
                "years": [
                    {
                        "year": 2019,
                        "count": 73701,
                        "nofollow": false
                    },
                    {
                        "year": 2018,
                        "count": 67957,
                        "nofollow": false
                    },
                    {
                        "year": 2017,
                        "count": 54585,
                        "nofollow": true
                    },
                    {
                        "year": 2016,
                        "count": 40253,
                        "nofollow": true
                    },
                    {
                        "year": 2015,
                        "count": 25900,
                        "nofollow": true
                    },
                    {
                        "year": 2014,
                        "count": 15364,
                        "nofollow": true
                    },
                    {
                        "year": 2013,
                        "count": 6348,
                        "nofollow": true
                    },
                    {
                        "year": 2012,
                        "count": 5395,
                        "nofollow": true
                    },
                    {
                        "year": 2011,
                        "count": 4333,
                        "nofollow": true
                    },
                    {
                        "year": 2010,
                        "count": 3908,
                        "nofollow": true
                    }
                ],
                "nofollow": true,
                "count": 297744
            },
            {
                "from": 2000,
                "to": 2009,
                "filter": "2000-01-01,2009-12-31",
                "decade": 2000,
                "years": [
                    {
                        "year": 2009,
                        "count": 3129,
                        "nofollow": true
                    },
                    {
                        "year": 2008,
                        "count": 2049,
                        "nofollow": true
                    },
                    {
                        "year": 2007,
                        "count": 1604,
                        "nofollow": true
                    },
                    {
                        "year": 2006,
                        "count": 1313,
                        "nofollow": true
                    },
                    {
                        "year": 2005,
                        "count": 1210,
                        "nofollow": true
                    },
                    {
                        "year": 2004,
                        "count": 1201,
                        "nofollow": true
                    },
                    {
                        "year": 2003,
                        "count": 1183,
                        "nofollow": true
                    },
                    {
                        "year": 2002,
                        "count": 1041,
                        "nofollow": true
                    },
                    {
                        "year": 2001,
                        "count": 1166,
                        "nofollow": true
                    },
                    {
                        "year": 2000,
                        "count": 1064,
                        "nofollow": true
                    }
                ],
                "nofollow": true,
                "count": 14960
            },
            {
                "from": 1990,
                "to": 1999,
                "filter": "1990-01-01,1999-12-31",
                "decade": 1990,
                "years": [
                    {
                        "year": 1999,
                        "count": 832,
                        "nofollow": true
                    },
                    {
                        "year": 1998,
                        "count": 757,
                        "nofollow": true
                    },
                    {
                        "year": 1997,
                        "count": 888,
                        "nofollow": true
                    },
                    {
                        "year": 1996,
                        "count": 796,
                        "nofollow": true
                    },
                    {
                        "year": 1995,
                        "count": 888,
                        "nofollow": true
                    },
                    {
                        "year": 1994,
                        "count": 852,
                        "nofollow": true
                    },
                    {
                        "year": 1993,
                        "count": 769,
                        "nofollow": true
                    },
                    {
                        "year": 1992,
                        "count": 687,
                        "nofollow": true
                    },
                    {
                        "year": 1991,
                        "count": 597,
                        "nofollow": true
                    },
                    {
                        "year": 1990,
                        "count": 556,
                        "nofollow": true
                    }
                ],
                "nofollow": true,
                "count": 7622
            },
            {
                "from": 1980,
                "to": 1989,
                "filter": "1980-01-01,1989-12-31",
                "decade": 1980,
                "years": [
                    {
                        "year": 1989,
                        "count": 449,
                        "nofollow": true
                    },
                    {
                        "year": 1988,
                        "count": 327,
                        "nofollow": true
                    },
                    {
                        "year": 1987,
                        "count": 351,
                        "nofollow": true
                    },
                    {
                        "year": 1986,
                        "count": 258,
                        "nofollow": true
                    },
                    {
                        "year": 1985,
                        "count": 229,
                        "nofollow": true
                    },
                    {
                        "year": 1984,
                        "count": 189,
                        "nofollow": true
                    },
                    {
                        "year": 1983,
                        "count": 211,
                        "nofollow": true
                    },
                    {
                        "year": 1982,
                        "count": 154,
                        "nofollow": true
                    },
                    {
                        "year": 1981,
                        "count": 68,
                        "nofollow": true
                    },
                    {
                        "year": 1980,
                        "count": 35,
                        "nofollow": true
                    }
                ],
                "nofollow": true,
                "count": 2271
            },
            {
                "from": 1970,
                "to": 1979,
                "filter": "1970-01-01,1979-12-31",
                "decade": 1970,
                "years": [
                    {
                        "year": 1979,
                        "count": 15,
                        "nofollow": true
                    },
                    {
                        "year": 1978,
                        "count": 17,
                        "nofollow": true
                    },
                    {
                        "year": 1977,
                        "count": 13,
                        "nofollow": true
                    },
                    {
                        "year": 1976,
                        "count": 7,
                        "nofollow": true
                    },
                    {
                        "year": 1975,
                        "count": 3,
                        "nofollow": true
                    },
                    {
                        "year": 1974,
                        "count": 2,
                        "nofollow": true
                    },
                    {
                        "year": 1973,
                        "count": 1,
                        "nofollow": true
                    },
                    {
                        "year": 1972,
                        "count": 2,
                        "nofollow": true
                    },
                    {
                        "year": 1971,
                        "count": 6,
                        "nofollow": true
                    },
                    {
                        "year": 1970,
                        "count": 1,
                        "nofollow": true
                    }
                ],
                "nofollow": true,
                "count": 67
            },
            {
                "from": 1960,
                "to": 1969,
                "filter": "1960-01-01,1969-12-31",
                "decade": 1960,
                "years": [
                    {
                        "year": 1962,
                        "count": 1,
                        "nofollow": true
                    }
                ],
                "nofollow": true,
                "count": 1
            },
            {
                "from": 1950,
                "to": 1959,
                "filter": "1950-01-01,1959-12-31",
                "decade": 1950,
                "years": [
                    {
                        "year": 1958,
                        "count": 1,
                        "nofollow": true
                    },
                    {
                        "year": 1954,
                        "count": 1,
                        "nofollow": true
                    }
                ],
                "nofollow": true,
                "count": 2
            }
        ]
    },
    "nofollow_collections": [
        "stores"
    ]
}

const App = () => {
    const [results, setResults] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('https://api.rawg.io/api/games?page=2&page_size=10&key=23bbe765fbe640c192d18e1f6c5987d3')
                setResults(response.data.results)
            } catch (error) {
                console.error("Error fetching data:", error)
            }
        }
        fetchData()
    }, [])

    return (
        <section className="cards grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] md:p-6">
            {results.map(result => {
                const cleanedTags = result.tags ? result.tags.map(tag => tag.name).slice(0, 6) : []
                const genre = result.genres && result.genres.length > 0 ? result.genres[0].name : "Unknown"
                const esrb = result.esrb_rating ? result.esrb_rating.id : null

                return (
                    <Card
                        key={result.id}
                        bgImage={result.background_image}
                        release={result.released}
                        rating={result.rating ? result.rating.toString() : "N/A"}
                        genre={genre}
                        name={result.name}
                        tags={cleanedTags}
                        meta={result.metacritic}
                        sugg={result.suggestions_count}
                        esrb={esrb}
                    />
                )
            })}
        </section>
    )
}

export default App