import type { Article } from '../types';

/**
 * 33 articles imported verbatim (text, headings & inline real photos) from Google Doc:
 * https://docs.google.com/document/d/1klbz7WoEfFNkhlpuCYViDcVzHBXrLqpvI1H5X-ivcJM/edit
 *  - 15 bilingual Triển lãm / Workshop articles (Tab 1)
 *  - 13 bilingual Bảo tàng Hà Nội articles (Tab 2)
 *  - 5 flagship Museum articles (Tabs 3–7)
 */
export const DOC_ARTICLES: Article[] = [
  {
    "id": "trien-lam-01-thuong-hang",
    "slug": "trien-lam-01-thuong-hang",
    "title": {
      "vi": "Thường hằng – Khoảng lặng của tâm thức trong những tầng sắc màu",
      "en": "Permanence – A Quiet Space within Layers of Colour"
    },
    "excerpt": {
      "vi": "Giữa dòng người xuôi ngược qua phố Ngô Quyền, triển lãm tranh thiền Thường hằng từng mở ra một khoảng lặng khác biệt vào tháng Chín năm 2026. Ở đó, hội họa trở thành lời mời nhìn sâu hơn vào chính mình, thay vì vội vàng tìm một lời giải cho mỗi bức tranh.",
      "en": "[COVER IMAGE] 813661140_122144609109089506_4367533654226765294_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-09-17",
    "endDate": "2026-09-26",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Hoàn Kiếm",
    "address": "Nhà triển lãm Mỹ thuật, 16 Ngô Quyền, Hà Nội",
    "openingHours": {
      "vi": "17/09 – 26/09/2026",
      "en": "17/09 – 26/09/2026"
    },
    "dates": "17/09 – 26/09/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "17–26/09/2026 | Nhà triển lãm Mỹ thuật, 16 Ngô Quyền, Hà Nội | Đã kết thúc.",
      "en": "17–26/09/2026 | Nhà triển lãm Mỹ thuật, 16 Ngô Quyền, Hà Nội | Đã kết thúc."
    },
    "heroImage": "assets/articles/drv-1jklRWqtCs2j08.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1jklRWqtCs2j08.jpg",
        "caption": "Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Giữa dòng người xuôi ngược qua phố Ngô Quyền, triển lãm tranh thiền Thường hằng từng mở ra một khoảng lặng khác biệt vào tháng Chín năm 2026. Ở đó, hội họa trở thành lời mời nhìn sâu hơn vào chính mình, thay vì vội vàng tìm một lời giải cho mỗi bức tranh.*",
            "en": "*[COVER IMAGE] 813661140_122144609109089506_4367533654226765294_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "",
            "en": "*Amid the bustle of Ngô Quyền Street, the Zen art exhibition Permanence offered a different kind of pause in September 2026. Painting became an invitation to look inward rather than hurry to find an answer in every picture.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ hình ảnh đến khoảng lặng",
          "en": "From imagery to stillness"
        },
        "body": [
          {
            "vi": "Từ ngày 17 đến 26/9/2026, Nhà triển lãm Mỹ thuật tại 16 Ngô Quyền giới thiệu gần 50 tác phẩm của họa sĩ Chân Như (Lê Mạnh Hùng) và hai học trò Định Tâm (Phan Nha Trang), Lê Hồng Giang. Chất thiền trong hội họa có thể được tiếp nhận qua cách màu sắc, đường nét và nhịp điệu được tổ chức; giữa những hình ảnh hữu hình là khoảng trống để cảm xúc tự phát triển.",
            "en": "From 17 to 26 September 2026, the Fine Arts Exhibition House at 16 Ngô Quyền presented nearly 50 works by Chân Như (Lê Mạnh Hùng) and his students Định Tâm (Phan Nha Trang) and Lê Hồng Giang. The contemplative quality of the paintings can be approached through colour, line and rhythm: between visible forms lie spaces in which feelings can develop."
          }
        ]
      },
      {
        "heading": {
          "vi": "Sơn mài và cuộc đối thoại với Thangka",
          "en": "Lacquer in dialogue with Thangka"
        },
        "body": [
          {
            "vi": "Một dấu ấn của triển lãm là sự gặp gỡ giữa truyền thống tranh Thangka và kỹ thuật sơn mài Việt Nam. Thay vì xem vật liệu như lớp trang trí bên ngoài, người thưởng lãm có thể chú ý đến chiều sâu của bề mặt, những sắc độ thay đổi theo ánh sáng và cách hình tượng được đặt trong bố cục.",
            "en": "One distinctive feature was an encounter between the Thangka painting tradition and Vietnamese lacquer technique. Rather than treating materials as mere decoration, viewers can attend to the depth of their surfaces, tones that shift with light and the placement of imagery within a composition."
          },
          {
            "vi": "Khi một triển lãm kết thúc, điều có thể ở lại lâu hơn là thói quen nhìn chậm. Với Thường hằng, chính việc dành thời gian cho một hình, một khoảng sáng hay một khoảng lặng cũng là cách tiếp cận nghệ thuật.",
            "en": "Long after an exhibition closes, the practice of looking slowly may remain. With Permanence, spending time with a form, a patch of light or a quiet interval is itself a way of approaching art."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "17–26 September 2026 | Fine Arts Exhibition House, 16 Ngô Quyền, Hanoi | Past event."
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Hoàn Kiếm",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924647983,
    "views": 5450,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Nh%C3%A0%20tri%E1%BB%83n%20l%C3%A3m%20M%E1%BB%B9%20thu%E1%BA%ADt%2C%2016%20Ng%C3%B4%20Quy%E1%BB%81n%2C%20H%C3%A0%20N%E1%BB%99i%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-02-vu-tru-song-song",
    "slug": "trien-lam-02-vu-tru-song-song",
    "title": {
      "vi": "Vũ trụ song song – Khi khoa học trở thành một cuộc dạo chơi giữa các vì sao",
      "en": "Parallel Universe – A Playful Journey through the Stars"
    },
    "excerpt": {
      "vi": "Một bầu trời sao không chỉ có ở phía trên đầu. Tại Galerie du Futur, triển lãm Vũ trụ song song đưa những khái niệm thiên văn tưởng chừng xa xôi vào một không gian mà người xem có thể quan sát và tự mình khám phá.",
      "en": "[COVER IMAGE] 811830271_122144608995089506_4589530670968253016_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-08-28",
    "endDate": "2026-10-01",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Ba Đình",
    "address": "Galerie du Futur, tầng 2, LOTTE Department Store, 54 Liễu Giai",
    "openingHours": {
      "vi": "28/08 – 01/10/2026",
      "en": "28/08 – 01/10/2026"
    },
    "dates": "28/08 – 01/10/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "28/08–01/10/2026 (theo poster, nguồn báo chí xác nhận ngày kết thúc) | Galerie du Futur, tầng 2, LOTTE Department Store, 54 Liễu Giai | Đã kết thúc.",
      "en": "28/08–01/10/2026 (theo poster, nguồn báo chí xác nhận ngày kết thúc) | Galerie du Futur, tầng 2, LOTTE Department Store, 54 Liễu Giai | Đã kết thúc."
    },
    "heroImage": "assets/articles/drv-1FFD0ZYyx5xMfG.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1FFD0ZYyx5xMfG.jpg",
        "caption": "Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc."
      },
      {
        "src": "assets/articles/ext-01.jpg",
        "caption": "Mô hình Hệ Mặt trời tại triển lãm, ảnh Hải Anh / Sóng trẻ"
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Một bầu trời sao không chỉ có ở phía trên đầu. Tại Galerie du Futur, triển lãm Vũ trụ song song đưa những khái niệm thiên văn tưởng chừng xa xôi vào một không gian mà người xem có thể quan sát và tự mình khám phá.*",
            "en": "*[COVER IMAGE] 811830271_122144608995089506_4589530670968253016_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "",
            "en": "*The starry sky is not always overhead. At Galerie du Futur, Parallel Universe brought seemingly distant astronomical concepts into a space that visitors could explore for themselves.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Mở cánh cửa tới thiên văn",
          "en": "Opening the door to astronomy"
        },
        "body": [
          {
            "vi": "Triển lãm do LOTTE Department Store phối hợp với Trung tâm Vũ trụ Việt Nam tổ chức tại 54 Liễu Giai. Năm khu vực được xây dựng quanh kính thiên văn, các định luật Kepler, Hệ Mặt trời, chòm sao và quỹ đạo vệ tinh. Hình ảnh, mô hình và ánh sáng giúp những khái niệm khó hình dung trở nên cụ thể hơn, nhất là với những người mới bắt đầu tìm hiểu khoa học.",
            "en": "Organised by LOTTE Department Store together with the Vietnam National Space Center, the exhibition at 54 Liễu Giai comprised five areas covering telescopes, Kepler’s laws, the Solar System, constellations and satellite orbits. Images, models and lighting made abstract concepts more tangible, especially for newcomers to science."
          },
          {
            "vi": "![Mô hình Hệ Mặt trời tại triển lãm, ảnh Hải Anh / Sóng trẻ](assets/articles/ext-01.jpg)",
            "en": "![Solar-system model at the exhibition; Hải Anh / Sóng trẻ](assets/articles/ext-01.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một câu hỏi, một hành tinh sáng lên",
          "en": "One question, one illuminated planet"
        },
        "body": [
          {
            "vi": "Ở khu vực Hệ Mặt trời, mô hình có nút bấm và đèn LED cho phép người xem lựa chọn một hành tinh để nhận biết vị trí của nó. Những thao tác trực tiếp như vậy tạo ra một điểm khởi đầu thú vị cho câu hỏi vì sao các thiên thể chuyển động, con người quan sát chúng bằng cách nào và vệ tinh có thể đi quanh Trái Đất ra sao.",
            "en": "In the Solar System section, a model equipped with buttons and LEDs allowed visitors to select a planet and identify its position. Such direct actions offer an engaging starting point for questions about why celestial bodies move, how people observe them and how satellites orbit Earth."
          },
          {
            "vi": "Điều đáng nhớ của Vũ trụ song song không chỉ là hình ảnh lung linh của không gian. Đó còn là khả năng biến sự tò mò thành động lực học hỏi, để một buổi đi chơi có thể trở thành cuộc gặp đầu tiên với thiên văn học.",
            "en": "What made Parallel Universe memorable was not only the luminous imagery of space. It was also the possibility of turning curiosity into learning, making an outing a first encounter with astronomy."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "28 August–1 October 2026 (poster dates; news report confirms the closing date) | Galerie du Futur, Level 2, LOTTE Department Store, 54 Liễu Giai | Past event."
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Ba Đình",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924648984,
    "views": 5210,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Galerie%20du%20Futur%2C%20t%E1%BA%A7ng%202%2C%20LOTTE%20Department%20Store%2C%2054%20Li%E1%BB%85u%20Giai%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-03-phia-sau-dong-duong",
    "slug": "trien-lam-03-phia-sau-dong-duong",
    "title": {
      "vi": "Phía sau Đông Dương – Tìm về căn tính Việt trong những lớp sơn mài",
      "en": "Indochina and After – Finding Vietnamese Identity through Layers of Lacquer"
    },
    "excerpt": {
      "vi": "Trong những hành lang thanh lịch của Sofitel Legend Metropole Hanoi, câu chuyện mỹ thuật Việt Nam không chỉ dừng lại ở ký ức một thời Đông Dương. Triển lãm Phía sau Đông Dương đặt ra một câu hỏi giản dị nhưng rộng mở: các thế hệ nghệ sĩ đi sau tìm đến căn tính",
      "en": "[COVER IMAGE] 814779630_122144608965089506_4100046843108541791_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-08-17",
    "endDate": "2026-10-08",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Hoàn Kiếm",
    "address": "Sảnh Opera Wing, Sofitel Legend Metropole Hanoi, 15 Ngô Quyền",
    "openingHours": {
      "vi": "17/08 – 08/10/2026",
      "en": "17/08 – 08/10/2026"
    },
    "dates": "17/08 – 08/10/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "17/08–08/10/2026 | Sảnh Opera Wing, Sofitel Legend Metropole Hanoi, 15 Ngô Quyền | The Muse Artspace; giám tuyển Vân Vi | Đã kết thúc.",
      "en": "17/08–08/10/2026 | Sảnh Opera Wing, Sofitel Legend Metropole Hanoi, 15 Ngô Quyền | The Muse Artspace; giám tuyển Vân Vi | Đã kết thúc."
    },
    "heroImage": "assets/articles/drv-1GzZL4eId32P7I.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1GzZL4eId32P7I.jpg",
        "caption": "Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc."
      },
      {
        "src": "assets/articles/ext-02.jpg",
        "caption": "Ảnh tư liệu triển lãm do The Muse Artspace công bố"
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Trong những hành lang thanh lịch của Sofitel Legend Metropole Hanoi, câu chuyện mỹ thuật Việt Nam không chỉ dừng lại ở ký ức một thời Đông Dương. Triển lãm Phía sau Đông Dương đặt ra một câu hỏi giản dị nhưng rộng mở: các thế hệ nghệ sĩ đi sau tìm đến căn tính của mình bằng cách nào?*",
            "en": "*[COVER IMAGE] 814779630_122144608965089506_4100046843108541791_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "",
            "en": "*In the elegant corridors of Sofitel Legend Metropole Hanoi, Vietnamese art reaches beyond memories of the Indochina era. Indochina and After posed a simple yet expansive question: how have later generations of artists found their own cultural identity?*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Ba người nghệ sĩ, ba cách tìm về nguồn cội",
          "en": "Three artists, three paths towards cultural roots"
        },
        "body": [
          {
            "vi": "The Muse Artspace giới thiệu các tác phẩm của Phan Cẩm Thượng, Lý Trực Sơn và Đỗ Thị Kim Đoan nhân dịp khách sạn kỷ niệm 125 năm thành lập. Phan Cẩm Thượng tiếp cận những lớp biểu tượng văn hóa cổ; Lý Trực Sơn phát triển ngôn ngữ hội họa từ cuộc gặp giữa nhiều truyền thống thẩm mỹ; Đỗ Thị Kim Đoan đưa hình ảnh đời sống gia đình và góc vườn vào tranh.",
            "en": "The Muse Artspace presented works by Phan Cẩm Thượng, Lý Trực Sơn and Đỗ Thị Kim Đoan as part of the hotel’s 125th anniversary celebrations. Phan Cẩm Thượng approached older cultural symbols, Lý Trực Sơn developed a visual language through encounters between aesthetic traditions, and Đỗ Thị Kim Đoan brought domestic life and garden scenes into her paintings."
          },
          {
            "vi": "![Ảnh tư liệu triển lãm do The Muse Artspace công bố](assets/articles/ext-02.jpg)",
            "en": "![Exhibition imagery published by The Muse Artspace](assets/articles/ext-02.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi di sản trở thành chất liệu của hiện tại",
          "en": "When heritage becomes a material for the present"
        },
        "body": [
          {
            "vi": "Điều làm nên sự cuốn hút của một triển lãm nhóm như thế nằm ở khoảng cách giữa các góc nhìn. Người xem có thể so sánh cách từng nghệ sĩ xử lý hình khối, bề mặt và nhịp điệu; một chất liệu quen thuộc không nhất thiết dẫn đến cùng một biểu đạt. Không gian khách sạn lâu đời cũng tạo thêm một lớp đối thoại giữa kiến trúc, lịch sử và tác phẩm.",
            "en": "The appeal of a group exhibition lies in the distance between its perspectives. Viewers can compare how each artist handles form, surface and rhythm; a familiar material need not lead to identical expression. The historic hotel setting adds another layer to the dialogue between architecture, history and artworks."
          },
          {
            "vi": "Phía sau Đông Dương vì thế gợi một cách hiểu rộng hơn về sự tiếp nối: trân trọng những gì đi trước, đồng thời cho phép nghệ thuật tìm ra con đường riêng trong mỗi thời đại.",
            "en": "Indochina and After suggests a broader understanding of continuity: respect for what came before, together with space for art to find its own path in each era."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "17 August–8 October 2026 | Opera Wing lobby, Sofitel Legend Metropole Hanoi, 15 Ngô Quyền | The Muse Artspace; curator Vân Vi | Past event."
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Hoàn Kiếm",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924649984,
    "views": 4970,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=S%E1%BA%A3nh%20Opera%20Wing%2C%20Sofitel%20Legend%20Metropole%20Hanoi%2C%2015%20Ng%C3%B4%20Quy%E1%BB%81n%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-04-vong",
    "slug": "trien-lam-04-vong",
    "title": {
      "vi": "VỌNG – Khi đất nung và mây tre cất tiếng nói của di sản",
      "en": "VỌNG – When Clay and Bamboo Give Heritage a Voice"
    },
    "excerpt": {
      "vi": "Mộc mạc của đất, mềm dẻo của sợi tre, những hình thể gợi nhớ đồ chơi và hội hè dân gian: VỌNG – Echoes of Heritage từng đưa cuộc gặp ấy vào không gian Fairmont Hanoi dịp Trung thu năm 2026.",
      "en": "[COVER IMAGE] 808614277_122144608971089506_3430022204305029937_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-09-25",
    "endDate": "2026-09-28",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Hoàn Kiếm",
    "address": "Junior Ballroom, tầng 2, Fairmont Hanoi, 10 Trần Nguyên Hãn",
    "openingHours": {
      "vi": "25/09 – 28/09/2026",
      "en": "25/09 – 28/09/2026"
    },
    "dates": "25/09 – 28/09/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "25–28/09/2026, 10:00–22:00 | Junior Ballroom, tầng 2, Fairmont Hanoi, 10 Trần Nguyên Hãn | Đã kết thúc.",
      "en": "25–28/09/2026, 10:00–22:00 | Junior Ballroom, tầng 2, Fairmont Hanoi, 10 Trần Nguyên Hãn | Đã kết thúc."
    },
    "heroImage": "assets/articles/drv-1mOHzAYldvU97f.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1mOHzAYldvU97f.jpg",
        "caption": "Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc."
      },
      {
        "src": "assets/articles/ext-03.jpg",
        "caption": "Khách tham quan VỌNG; ảnh do ban tổ chức cung cấp, Việt Nam News"
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Mộc mạc của đất, mềm dẻo của sợi tre, những hình thể gợi nhớ đồ chơi và hội hè dân gian: VỌNG – Echoes of Heritage từng đưa cuộc gặp ấy vào không gian Fairmont Hanoi dịp Trung thu năm 2026.*",
            "en": "*[COVER IMAGE] 808614277_122144608971089506_3430022204305029937_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "",
            "en": "*The earthiness of clay, the flexibility of bamboo and forms suggestive of folk toys and festivities: VỌNG – Echoes of Heritage brought these elements together at Fairmont Hanoi during the 2026 Mid-Autumn Festival.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi hai chất liệu gặp nhau",
          "en": "When two materials meet"
        },
        "body": [
          {
            "vi": "Hai nghệ sĩ Vũ Hữu Nhung và Trần Thược mang đến triển lãm đôi những thực hành tạo hình khác biệt. Gắn bó với gốm Phù Lãng, Vũ Hữu Nhung tìm cách mở rộng khả năng biểu đạt của đất và men từ đồ dùng quen thuộc sang điêu khắc. Với tre và mây, Trần Thược khai thác đường cong, khoảng hở và nhịp đan để tạo dựng hình khối.",
            "en": "The two artists, Vũ Hữu Nhung and Trần Thược, brought distinct sculptural practices to the exhibition. Working with Phù Lãng pottery, Nhung explored the expressive potential of clay and glaze beyond familiar household objects. Through bamboo and rattan, Thược built forms from curves, openings and the rhythms of weaving."
          },
          {
            "vi": "![Khách tham quan VỌNG; ảnh do ban tổ chức cung cấp, Việt Nam News](assets/articles/ext-03.jpg)",
            "en": "![Visitors at VỌNG; photo courtesy of the organisers, Viet Nam News](assets/articles/ext-03.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Di sản không đứng yên",
          "en": "Heritage never stands still"
        },
        "body": [
          {
            "vi": "Đặt gốm cạnh những cấu trúc đan, người xem có thể cảm nhận sự tương phản giữa vật liệu đặc và khoảng rỗng, giữa bề mặt nung và những sợi đan đan cài. Những yếu tố ấy cho thấy di sản không chỉ là một danh sách các hình mẫu cần lưu giữ, mà còn là kho tri thức có thể trở thành nền tảng cho sáng tác mới.",
            "en": "Placed beside woven structures, ceramic sculptures reveal a contrast between solidity and openness, fired surfaces and interlacing strands. These qualities show heritage as more than a catalogue of forms to safeguard: it is a body of knowledge that can support new artistic practices."
          },
          {
            "vi": "VỌNG gợi nhắc rằng tiếng nói của làng nghề vẫn có thể vang vọng trong đời sống đương đại, khi nghệ sĩ không ngừng đặt những câu hỏi mới cho chất liệu đã đi cùng nhiều thế hệ.",
            "en": "VỌNG reminds us that craft traditions can continue to resonate in contemporary life when artists ask new questions of materials that have accompanied generations."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "25–28 September 2026, 10 am–10 pm | Junior Ballroom, Level 2, Fairmont Hanoi, 10 Trần Nguyên Hãn | Past event."
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Hoàn Kiếm",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924650985,
    "views": 4730,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Junior%20Ballroom%2C%20t%E1%BA%A7ng%202%2C%20Fairmont%20Hanoi%2C%2010%20Tr%E1%BA%A7n%20Nguy%C3%AAn%20H%C3%A3n%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-05-thoi-hoa",
    "slug": "trien-lam-05-thoi-hoa",
    "title": {
      "vi": "Thời Hoa – Khi thời gian nở thành những góc nhìn",
      "en": "The Flowering of Time – When Time Blossoms into Perspectives"
    },
    "excerpt": {
      "vi": "[ẢNH BÌA – CẦN SỬA POSTER] 796426560_122144608899089506_7948488366993714147_n.jpg — Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc.",
      "en": "[COVER IMAGE – CORRECT POSTER] 796426560_122144608899089506_7948488366993714147_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-09-01",
    "endDate": "2026-09-27",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Hoàn Kiếm",
    "address": "Nương Náu Art Hub, 13B Nguyễn Gia Thiều, Hà Nội",
    "openingHours": {
      "vi": "01/09 – 27/09/2026",
      "en": "01/09 – 27/09/2026"
    },
    "dates": "01/09 – 27/09/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "01–27/09/2026, 10:00–18:00 | Nương Náu Art Hub, 13B Nguyễn Gia Thiều, Hà Nội | Đã kết thúc.",
      "en": "01–27/09/2026, 10:00–18:00 | Nương Náu Art Hub, 13B Nguyễn Gia Thiều, Hà Nội | Đã kết thúc."
    },
    "heroImage": "assets/articles/ext-04.jpg",
    "gallery": [
      {
        "src": "assets/articles/ext-04.jpg",
        "caption": "Hình ảnh giới thiệu Thời Hoa; Nương Náu Art Hub qua Harper’s Bazaar Việt Nam."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*[ẢNH BÌA – CẦN SỬA POSTER] 796426560_122144608899089506_7948488366993714147_n.jpg** — Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc.*",
            "en": "*[COVER IMAGE – CORRECT POSTER] 796426560_122144608899089506_7948488366993714147_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "*Thời gian đôi khi không hiện ra như một chiếc đồng hồ. Nó giống một mùa hoa: bắt đầu âm thầm, biến đổi và để lại dấu vết. Từ hình ảnh ấy, Thời Hoa đưa năm thực hành nghệ thuật gặp nhau tại Nương Náu Art Hub trong tháng Chín 2026.*",
            "en": "*Time does not always appear as a clock. It can resemble a flowering season: beginning quietly, transforming and leaving traces. Taking that image as a starting point, The Flowering of Time brought five artistic practices together at Nương Náu Art Hub in September 2026.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Năm cuộc gặp với thời gian",
          "en": "Five encounters with time"
        },
        "body": [
          {
            "vi": "Trưng bày quy tụ Phạm Khắc Quang, Nguyễn Thế Hùng, Quách Bắc, MYAN và Hoàng Trần. Những nghệ sĩ thuộc các thế hệ và hướng thực hành khác nhau mở ra cơ hội để người xem đối chiếu cách mỗi người cảm nhận, sắp xếp và diễn giải thế giới qua nghệ thuật. Trong một triển lãm nhóm, sự khác biệt chính là một phần quan trọng của trải nghiệm.",
            "en": "The showcase brought together Phạm Khắc Quang, Nguyễn Thế Hùng, Quách Bắc, MYAN and Hoàng Trần. Their different generations and practices invited viewers to compare how each artist perceives, arranges and interprets the world. In a group exhibition, difference is an essential part of the experience."
          },
          {
            "vi": "![Hình ảnh giới thiệu Thời Hoa; Nương Náu Art Hub qua Harper’s Bazaar Việt Nam.](assets/articles/ext-04.jpg)",
            "en": "![Thời Hoa promotional imagery; Nương Náu Art Hub via Harper’s Bazaar Vietnam.](assets/articles/ext-04.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Dấu vết của một mùa đã qua",
          "en": "Traces of a season gone by"
        },
        "body": [
          {
            "vi": "Thời Hoa không buộc người thưởng lãm phải tìm một câu trả lời duy nhất về thời gian. Có thể bắt đầu từ một tương phản màu sắc, chất liệu hay cách tác phẩm được đặt cạnh nhau; hãy để cảm nhận đầu tiên dẫn đến những câu hỏi tiếp theo. Nghệ thuật không chỉ ghi lại điều nhìn thấy mà còn có thể làm thay đổi cách chúng ta nhìn.",
            "en": "The Flowering of Time did not demand one answer about the nature of time. A contrast of colours, materials or the juxtaposition of works can be a starting point, with an initial impression leading to further questions. Art can do more than record what is seen; it can transform the way we look."
          },
          {
            "vi": "Khi triển lãm khép lại, câu chuyện về thời gian vẫn tiếp tục bằng những ký ức mà mỗi người mang theo, như những hạt giống của một mùa mới.",
            "en": "As the exhibition closed, its story of time could continue in the memories visitors carried away, like seeds of a new season."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "1–27 September 2026, 10 am–6 pm | Nương Náu Art Hub, 13B Nguyễn Gia Thiều, Hanoi | Past event."
          },
          {
            "vi": "",
            "en": "*Editorial note (not for publication): correct the address if the poster reads 3B; referenced sources give 13B.*"
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Hoàn Kiếm",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924651985,
    "views": 4490,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=N%C6%B0%C6%A1ng%20N%C3%A1u%20Art%20Hub%2C%2013B%20Nguy%E1%BB%85n%20Gia%20Thi%E1%BB%81u%2C%20H%C3%A0%20N%E1%BB%99i%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-06-thien-ha-lam",
    "slug": "trien-lam-06-thien-ha-lam",
    "title": {
      "vi": "Thiên Hà Lam – Một miền xanh trên mặt cong của gốm",
      "en": "Azure Galaxy – A Realm of Blue upon Curving Ceramics"
    },
    "excerpt": {
      "vi": "Một sắc lam có thể gợi về dòng men cổ, mặt nước hay một bầu trời không có đường biên. Với Thiên Hà Lam, nghệ sĩ Trương Tân đặt sắc xanh ấy vào cuộc gặp giữa nghệ thuật đương đại và chất liệu gốm, mở ra một thế giới để ánh nhìn chuyển động cùng hình khối.",
      "en": "[COVER IMAGE] 868122300_122148650571089506_8661970116434635845_n-2.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-10-03",
    "endDate": "2026-11-15",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Thanh Xuân",
    "address": "VCCA, tầng B1-R3, Royal City, 72A Nguyễn Trãi, Hà Nội",
    "openingHours": {
      "vi": "03/10 – 15/11/2026",
      "en": "03/10 – 15/11/2026"
    },
    "dates": "03/10 – 15/11/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "03/10–15/11/2026 | VCCA, tầng B1-R3, Royal City, 72A Nguyễn Trãi, Hà Nội | Nghệ sĩ Trương Tân; giám tuyển Đỗ Tường Linh | Đã kết thúc.",
      "en": "03/10–15/11/2026 | VCCA, tầng B1-R3, Royal City, 72A Nguyễn Trãi, Hà Nội | Nghệ sĩ Trương Tân; giám tuyển Đỗ Tường Linh | Đã kết thúc."
    },
    "heroImage": "assets/articles/drv-1bmtHSbCBuXdpx.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1bmtHSbCBuXdpx.jpg",
        "caption": "Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Một sắc lam có thể gợi về dòng men cổ, mặt nước hay một bầu trời không có đường biên. Với Thiên Hà Lam, nghệ sĩ Trương Tân đặt sắc xanh ấy vào cuộc gặp giữa nghệ thuật đương đại và chất liệu gốm, mở ra một thế giới để ánh nhìn chuyển động cùng hình khối.*",
            "en": "*[COVER IMAGE] 868122300_122148650571089506_8661970116434635845_n-2.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "",
            "en": "*A shade of blue can evoke old ceramic glazes, water or a boundless sky. In Azure Galaxy, artist Trương Tân placed that colour at the intersection of contemporary art and ceramics, inviting the eye to travel with three-dimensional forms.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ mặt phẳng đến những đường cong",
          "en": "From flat surfaces to curved forms"
        },
        "body": [
          {
            "vi": "Tại VCCA, triển lãm cá nhân của Trương Tân do Đỗ Tường Linh giám tuyển giới thiệu gần 200 sáng tác trên chất liệu gốm và 300 phác họa phong cảnh. Sự kết hợp ấy đặt hai cách nhìn cạnh nhau: những nét vẽ ghi lại cảnh quan và những hình ảnh được triển khai trên bề mặt ba chiều của vật thể.",
            "en": "At VCCA, Trương Tân’s solo exhibition, curated by Đỗ Tường Linh, featured nearly 200 ceramic artworks and 300 landscape sketches. Their juxtaposition brought together two ways of looking: lines recording landscapes and images unfolding across three-dimensional objects."
          },
          {
            "vi": "Khi nét vẽ đi qua thân bình hay lòng bát, hình ảnh không còn có thể được nắm bắt trọn vẹn từ một hướng. Sắc men và độ cong trở thành một phần của bố cục, mời người xem thay đổi vị trí để khám phá mối quan hệ giữa hình ảnh và vật thể.",
            "en": "When a painted line passes across a vessel or a bowl, the image can no longer be grasped completely from one direction. The glaze and curvature become part of the composition, inviting visitors to change their viewpoint."
          }
        ]
      },
      {
        "heading": {
          "vi": "Một nghệ sĩ tiếp tục học từ đất và lửa",
          "en": "An artist continuing to learn from clay and fire"
        },
        "body": [
          {
            "vi": "Những thử nghiệm với gốm cho thấy việc sáng tạo cũng có thể bắt đầu bằng thái độ của người đang học. Quá trình làm việc với thợ gốm, sự biến thiên của sắc men sau khi nung và đặc tính riêng của chất liệu là những yếu tố đáng chú ý trong hành trình ấy. Trước khi triển lãm khép lại, buổi trò chuyện Tìm một thiên hà lam ngày 14/11 giúp công chúng tiếp cận thêm quá trình sáng tác.",
            "en": "The ceramic experiments suggested that creation can begin with the attitude of a learner. Working with ceramic artisans, the changes of glaze during firing and the particular characteristics of the material were significant aspects of that process. Before closing, an artist talk on 14 November offered further insight into how the exhibition developed."
          },
          {
            "vi": "Thiên Hà Lam để lại một câu hỏi thú vị về giới hạn của hội họa: điều gì xảy ra khi bức tranh không còn nằm yên trên một mặt phẳng?",
            "en": "Azure Galaxy leaves an intriguing question about the limits of painting: what happens when a picture no longer stays still on a flat surface?"
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "3 October–15 November 2026 | VCCA, B1-R3, Royal City, 72A Nguyễn Trãi, Hanoi | Artist Trương Tân; curator Đỗ Tường Linh | Past event."
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Thanh Xuân",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924652985,
    "views": 4250,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=VCCA%2C%20t%E1%BA%A7ng%20B1-R3%2C%20Royal%20City%2C%2072A%20Nguy%E1%BB%85n%20Tr%C3%A3i%2C%20H%C3%A0%20N%E1%BB%99i%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-07-dien-anh-khong-dung-mot-minh",
    "slug": "trien-lam-07-dien-anh-khong-dung-mot-minh",
    "title": {
      "vi": "Điện ảnh không đứng một mình – Những cuộc gặp phía sau màn ảnh",
      "en": "Cinema Never Stands Alone – Encounters Beyond the Screen"
    },
    "excerpt": {
      "vi": "Khi đèn trong rạp tắt, một bộ phim hiện ra bằng ánh sáng, âm thanh, chuyển động và vô số lựa chọn sáng tạo. Nhưng màn ảnh không phải một thế giới khép kín. Buổi trò chuyện Điện ảnh không đứng một mình tại Casa Italia mở ra một cách nhìn rộng hơn về nghệ thuật ",
      "en": "[COVER IMAGE] 866487651_122148650679089506_3069957538153420790_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-10-28",
    "endDate": "2026-10-28",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Hoàn Kiếm",
    "address": "Casa Italia, 18 Lê Phụng Hiểu, Hà Nội",
    "openingHours": {
      "vi": "28/10/2026",
      "en": "28/10/2026"
    },
    "dates": "28/10/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "14:00, 28/10/2026 | Casa Italia, 18 Lê Phụng Hiểu, Hà Nội | Thuộc Tuần phim Italia tại Việt Nam 2026 | Đã kết thúc.",
      "en": "14:00, 28/10/2026 | Casa Italia, 18 Lê Phụng Hiểu, Hà Nội | Thuộc Tuần phim Italia tại Việt Nam 2026 | Đã kết thúc."
    },
    "heroImage": "assets/articles/drv-1f494FXiEACXXr.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1f494FXiEACXXr.jpg",
        "caption": "Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc."
      },
      {
        "src": "assets/articles/ext-05.jpg",
        "caption": "Poster gốc Cinetalk do Hanoi Grapevine đăng tải"
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Khi đèn trong rạp tắt, một bộ phim hiện ra bằng ánh sáng, âm thanh, chuyển động và vô số lựa chọn sáng tạo. Nhưng màn ảnh không phải một thế giới khép kín. Buổi trò chuyện Điện ảnh không đứng một mình tại Casa Italia mở ra một cách nhìn rộng hơn về nghệ thuật điện ảnh.*",
            "en": "*[COVER IMAGE] 866487651_122148650679089506_3069957538153420790_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "",
            "en": "*When the lights go down, a film appears through light, sound, movement and countless creative choices. Yet the screen is no closed world. Cinema Never Stands Alone, a discussion at Casa Italia, opened a broader way of looking at film.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Điện ảnh ở giao điểm của nhiều thực hành",
          "en": "Film at the crossroads of artistic practices"
        },
        "body": [
          {
            "vi": "Diễn ra trong khuôn khổ Tuần phim Italia tại Việt Nam năm 2026, buổi cinetalk đặt trọng tâm vào tính liên ngành trong nghệ thuật nhìn từ điện ảnh. Chương trình có sự tham gia theo thông báo của đạo diễn Bùi Kim Quy, nhà sản xuất nghệ thuật Hà Minh Thư, nghệ sĩ trình diễn và giáo dục múa Lyon D. Nguyen; điều phối bởi Nguyễn Tú Hằng của Hanoi Grapevine.",
            "en": "Part of the 2026 Italian Film Week in Vietnam, the cine-talk focused on interdisciplinarity in the arts through cinema. The announced panel included director Bùi Kim Quy, art producer Hà Minh Thư and performance artist and dance educator Lyon D. Nguyen, moderated by Nguyễn Tú Hằng of Hanoi Grapevine."
          },
          {
            "vi": "![Poster gốc Cinetalk do Hanoi Grapevine đăng tải](assets/articles/ext-05.jpg)",
            "en": "![Original cine-talk poster published by Hanoi Grapevine](assets/articles/ext-05.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một bộ phim được tạo nên từ điều gì?",
          "en": "What makes a film?"
        },
        "body": [
          {
            "vi": "Từ những vai trò khác nhau trên bàn tọa đàm, chủ đề mở ra nhiều câu hỏi: chuyển động cơ thể có thể trở thành ngôn ngữ kể chuyện thế nào? Thiết kế không gian, hội họa hay nhịp điệu âm thanh có thể làm đổi khác cách một cảnh phim tác động đến người xem ra sao? Những câu hỏi này không chỉ dành cho người làm phim, mà còn gợi một cách xem phim chủ động hơn.",
            "en": "The different perspectives represented on the panel invited questions: how can bodily movement become a language of storytelling? How might spatial design, painting or the rhythm of sound change the way a scene affects its audience? Such questions are not only for filmmakers; they also encourage a more active way of watching."
          },
          {
            "vi": "Ngay cả khi buổi trò chuyện đã qua, thông điệp của chủ đề vẫn hữu ích. Lần tới xem một bộ phim, thử dành chút chú ý cho cách hình ảnh, âm thanh và chuyển động cùng tạo nên cảm xúc, thay vì chỉ theo dõi cốt truyện.",
            "en": "Even after the discussion, its central theme remains useful. Next time you watch a film, pay attention to how imagery, sound and movement create feeling together, rather than following only the plot."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "2 pm, 28 October 2026 | Casa Italia, 18 Lê Phụng Hiểu, Hanoi | Italian Film Week in Vietnam 2026 | Past event."
          },
          {
            "vi": "",
            "en": "*Image note (not for publication): No verified suitable reportage photograph was found; the supplementary link is original promotional material. It may be replaced with organiser-approved imagery.*"
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Hoàn Kiếm",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924653985,
    "views": 4010,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Casa%20Italia%2C%2018%20L%C3%AA%20Ph%E1%BB%A5ng%20Hi%E1%BB%83u%2C%20H%C3%A0%20N%E1%BB%99i%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-08-huyen-sac-xoay-van",
    "slug": "trien-lam-08-huyen-sac-xoay-van",
    "title": {
      "vi": "Huyễn sắc xoay vần – Khi sắc màu thoát khỏi khuôn hình",
      "en": "Spinning Ghost Colors – When Colour Escapes the Frame"
    },
    "excerpt": {
      "vi": "[ẢNH BÌA – CẦN SỬA POSTER] 861981530_122148650577089506_1596517128948091821_n.jpg — Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc.",
      "en": "[COVER IMAGE – CORRECT POSTER] 861981530_122148650577089506_1596517128948091821_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-10-09",
    "endDate": "2026-12-06",
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan",
      "en": "Free admission"
    },
    "district": "Hoàn Kiếm",
    "address": "Japan Foundation, 27 Quang Trung, Hà Nội",
    "openingHours": {
      "vi": "09/10 – 06/12/2026",
      "en": "09/10 – 06/12/2026"
    },
    "dates": "09/10 – 06/12/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "09/10–06/12/2026, 09:00–18:00 | Japan Foundation, 27 Quang Trung, Hà Nội | Vào cửa miễn phí trong thời gian triển lãm | Đã kết thúc.",
      "en": "09/10–06/12/2026, 09:00–18:00 | Japan Foundation, 27 Quang Trung, Hà Nội | Vào cửa miễn phí trong thời gian triển lãm | Đã kết thúc."
    },
    "heroImage": "assets/articles/ext-06.jpg",
    "gallery": [
      {
        "src": "assets/articles/ext-06.jpg",
        "caption": "Ảnh tư liệu sắp đặt của nghệ sĩ trên trang Japan Foundation"
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*[ẢNH BÌA – CẦN SỬA POSTER] 861981530_122148650577089506_1596517128948091821_n.jpg** — Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc.*",
            "en": "*[COVER IMAGE – CORRECT POSTER] 861981530_122148650577089506_1596517128948091821_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "*Những vòng tròn nhiều màu không còn chỉ là vật dụng quen thuộc. Qua bàn tay nghệ sĩ Nhật Bản Kito Kengo, chúng trở thành những đường vẽ trải rộng trong không gian, nơi mỗi bước chân có thể làm xuất hiện một bố cục khác.*",
            "en": "*Colourful hoops are no longer just familiar everyday objects. In the hands of Japanese artist Kito Kengo, they become lines spreading through space, where every step can reveal a different composition.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Sắc màu chiếm lĩnh không gian",
          "en": "Colour inhabits space"
        },
        "body": [
          {
            "vi": "Triển lãm cá nhân đầu tiên của Kito Kengo tại Việt Nam diễn ra ở Trung tâm Giao lưu Văn hóa Nhật Bản tại Việt Nam. Một tác phẩm lớn kết nối hàng trăm vòng nhựa rực rỡ từ phòng trưng bày ra sân vườn. Những vòng đan nhau không tạo thành một bức tranh phẳng mà thành cấu trúc có chiều sâu, thay đổi theo góc nhìn của khách thưởng lãm.",
            "en": "Kito Kengo’s first solo exhibition in Vietnam took place at the Japan Foundation Center for Cultural Exchange. A large-scale work joined hundreds of brightly coloured hoops from the gallery into the garden. Rather than forming a flat picture, the intersecting circles became a spatial structure that shifted with the viewer’s position."
          },
          {
            "vi": "![Ảnh tư liệu sắp đặt của nghệ sĩ trên trang Japan Foundation](assets/articles/ext-06.jpg)",
            "en": "![Installation reference photograph on the Japan Foundation website](assets/articles/ext-06.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ chiếc đèn lồng bắt gặp ở Hà Nội",
          "en": "From a lantern discovered in Hanoi"
        },
        "body": [
          {
            "vi": "Tác phẩm thứ hai lấy cảm hứng từ một chiếc đèn lồng tự xoay mà nghệ sĩ gặp trong quá trình khảo sát Hà Nội. Kết hợp với gương và bộ lọc màu, vật dụng quen thuộc mở ra những lớp phản chiếu và hình ảnh biến đổi. Từ một vật nhỏ trong đời sống phố thị đến một sắp đặt nghệ thuật, hành trình ấy cho thấy sức gợi của những thứ thường ngày.",
            "en": "The second installation was inspired by a self-rotating lantern encountered during the artist’s research in Hanoi. Combined with mirrors and colour filters, the familiar object produced layers of reflection and changing images. Its journey from an everyday urban object to an installation demonstrated the creative potential of ordinary things."
          },
          {
            "vi": "Thay vì chỉ đứng trước một tác phẩm, người xem trở thành một phần của trải nghiệm khi di chuyển và thay đổi góc quan sát. Đó cũng là cách Huyễn sắc xoay vần gợi một mối liên hệ mới giữa con người, ánh sáng và nơi chốn.",
            "en": "Rather than simply standing before an artwork, visitors became part of the experience through movement and shifting perspectives. This is how Spinning Ghost Colors suggests a new relationship between people, light and place."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "9 October–6 December 2026, 9 am–6 pm | Japan Foundation, 27 Quang Trung, Hanoi | Free admission during the exhibition | Past event."
          },
          {
            "vi": "",
            "en": "*Editorial note (not for publication): official Vietnamese title is Huyễn sắc xoay vần; correct the poster.*"
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Hoàn Kiếm",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924654985,
    "views": 3770,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Japan%20Foundation%2C%2027%20Quang%20Trung%2C%20H%C3%A0%20N%E1%BB%99i%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-09-coffee-weekend-fair",
    "slug": "trien-lam-09-coffee-weekend-fair",
    "title": {
      "vi": "Coffee Weekend Fair – Khi hương cà phê gặp những bàn tay sáng tạo",
      "en": "Coffee Weekend Fair – Where Coffee Meets Creative Hands"
    },
    "excerpt": {
      "vi": "Một chiếc cốc không chỉ chứa cà phê. Nó có thể trở thành bề mặt của một bức vẽ, điểm khởi đầu cho một câu chuyện thủ công hay kỷ niệm của buổi cuối tuần. Coffee Weekend Fair tại Lotte Mall West Lake Hanoi kết hợp văn hóa thưởng thức cà phê với những hoạt động ",
      "en": "[COVER IMAGE] 862755643_122148650613089506_101175585523274515_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-10-30",
    "endDate": "2026-11-01",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Tây Hồ",
    "address": "Quảng trường ngoài trời tầng 1, Lotte Mall West Lake Hanoi, 272 Võ Chí Công",
    "openingHours": {
      "vi": "30/10 – 01/11/2026",
      "en": "30/10 – 01/11/2026"
    },
    "dates": "30/10 – 01/11/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "30/10–01/11/2026, 09:30–22:00 | Quảng trường ngoài trời tầng 1, Lotte Mall West Lake Hanoi, 272 Võ Chí Công | Workshop theo chương trình của ban tổ chức | Đã kết thúc.",
      "en": "30/10–01/11/2026, 09:30–22:00 | Quảng trường ngoài trời tầng 1, Lotte Mall West Lake Hanoi, 272 Võ Chí Công | Workshop theo chương trình của ban tổ chức | Đã kết thúc."
    },
    "heroImage": "assets/articles/drv-1fMtvzMLc-eByO.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1fMtvzMLc-eByO.jpg",
        "caption": "Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Một chiếc cốc không chỉ chứa cà phê. Nó có thể trở thành bề mặt của một bức vẽ, điểm khởi đầu cho một câu chuyện thủ công hay kỷ niệm của buổi cuối tuần. Coffee Weekend Fair tại Lotte Mall West Lake Hanoi kết hợp văn hóa thưởng thức cà phê với những hoạt động sáng tạo như thế.*",
            "en": "*[COVER IMAGE] 862755643_122148650613089506_101175585523274515_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "",
            "en": "*A cup holds more than coffee. It can become the surface of a painting, the starting point for a craft story or a keepsake from a weekend. Coffee Weekend Fair at Lotte Mall West Lake Hanoi brought coffee culture together with creative experiences of this kind.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một khu phố cà phê giữa không gian mở",
          "en": "A coffee street in an open-air setting"
        },
        "body": [
          {
            "vi": "Từ 30/10 đến 1/11/2026, Craftopia phối hợp với Lotte Mall West Lake Hanoi tổ chức hội chợ theo ý tưởng phố cà phê. Chương trình được giới thiệu với gian hàng ẩm thực, sản phẩm sáng tạo, nhạc acoustic và các hoạt động giải trí. Không gian ngoài trời giúp việc thưởng thức cà phê trở thành một dịp gặp gỡ thay vì chỉ dừng ở một thức uống.",
            "en": "From 30 October to 1 November 2026, Craftopia and Lotte Mall West Lake Hanoi organised a fair inspired by the idea of a coffee street. The advertised programme included food and creative stalls, acoustic music and entertainment. The outdoor setting invited visitors to treat coffee as a social occasion rather than merely a drink."
          }
        ]
      },
      {
        "heading": {
          "vi": "Thử làm một vật nhỏ bằng chính đôi tay",
          "en": "Make a small object with your own hands"
        },
        "body": [
          {
            "vi": "Điểm đáng chú ý đối với người yêu thủ công là các workshop được giới thiệu trong chương trình: vẽ cốc, làm nến thơm gợi hương cà phê, làm xà phòng và trải nghiệm pha chế. Thay vì mua một sản phẩm đã hoàn thiện, người tham gia có thể tìm hiểu vật liệu, thử lựa chọn màu sắc hoặc hương thơm và trải nghiệm một phần quá trình tạo tác.",
            "en": "For craft enthusiasts, the announced programme featured workshops in cup painting, coffee-scented candles, handmade soap and coffee brewing. Rather than purchasing a finished product, participants could explore materials, choose colours or scents and experience part of the making process."
          },
          {
            "vi": "Sự kết hợp giữa ẩm thực và thủ công cũng gợi một hướng trải nghiệm đô thị thú vị: biến thời gian thư giãn thành dịp học một kỹ năng mới và kết nối với những người có cùng sở thích.",
            "en": "Combining food culture and crafts suggests an engaging urban experience: transforming leisure time into an opportunity to learn a new skill and meet people with similar interests."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "30 October–1 November 2026, 9:30 am–10 pm | Level 1 outdoor plaza, Lotte Mall West Lake Hanoi, 272 Võ Chí Công | Workshops as advertised by the organisers | Past event."
          },
          {
            "vi": "",
            "en": "*Image note (not for publication): No verified suitable reportage photograph was found; the supplementary link is original promotional material. It may be replaced with organiser-approved imagery.*"
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Tây Hồ",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924655985,
    "views": 3530,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Qu%E1%BA%A3ng%20tr%C6%B0%E1%BB%9Dng%20ngo%C3%A0i%20tr%E1%BB%9Di%20t%E1%BA%A7ng%201%2C%20Lotte%20Mall%20West%20Lake%20Hanoi%2C%20272%20V%C3%B5%20Ch%C3%AD%20C%C3%B4ng%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-10-mot-ha-noi-trieu-buoc-tien",
    "slug": "trien-lam-10-mot-ha-noi-trieu-buoc-tien",
    "title": {
      "vi": "Một Hà Nội. Triệu bước tiến – Thành phố qua những nhịp chân và khung hình",
      "en": "One Hanoi. A Million Steps Forward – A City through Footsteps and Photographs"
    },
    "excerpt": {
      "vi": "[ẢNH BÌA – CẦN SỬA POSTER] 831400198_122146220085089506_5364848105682832601_n.jpg — Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc.",
      "en": "[COVER IMAGE – CORRECT POSTER] 831400198_122146220085089506_5364848105682832601_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-09-26",
    "endDate": "2026-10-18",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Hoàn Kiếm",
    "address": "Phố đi bộ Đinh Tiên Hoàng, khu vực Hồ Gươm, Hà Nội",
    "openingHours": {
      "vi": "26/09 – 18/10/2026",
      "en": "26/09 – 18/10/2026"
    },
    "dates": "26/09 – 18/10/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "26/09–18/10/2026 | Phố đi bộ Đinh Tiên Hoàng, khu vực Hồ Gươm, Hà Nội | Đã kết thúc. Ghi chú biên tập (không đăng): địa điểm trên poster khác thông báo chính thức; ưu tiên Đinh Tiên Hoàng.",
      "en": "26/09–18/10/2026 | Phố đi bộ Đinh Tiên Hoàng, khu vực Hồ Gươm, Hà Nội | Đã kết thúc. Ghi chú biên tập (không đăng): địa điểm trên poster khác thông báo chính thức; ưu tiên Đinh Tiên Hoàng."
    },
    "heroImage": "assets/articles/drv-1QVG09bE3u5iAn.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1QVG09bE3u5iAn.jpg",
        "caption": "Một Hà Nội. Triệu bước tiến – Thành phố qua những nhịp chân và khung hình"
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*[ẢNH BÌA – CẦN SỬA POSTER] 831400198_122146220085089506_5364848105682832601_n.jpg** — Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc.*",
            "en": "*[COVER IMAGE – CORRECT POSTER] 831400198_122146220085089506_5364848105682832601_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "*Ngắm Hà Nội từ một bước chân chạy bộ khác với nhìn thành phố qua cửa kính xe. Những cây cầu, hàng cây và khuôn mặt bên đường có thể hiện ra cùng một nhịp điệu mới. Triển lãm ảnh Một Hà Nội. Triệu bước tiến từng đưa những lát cắt đó đến không gian công cộng bên Hồ Gươm.*",
            "en": "*Seeing Hanoi on foot differs from looking through a vehicle window. Bridges, trees and faces along the way can take on a different rhythm. The photography exhibition One Hanoi. A Million Steps Forward brought such fragments into the public space beside Hoàn Kiếm Lake.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Ba mươi góc nhìn về một thành phố",
          "en": "Thirty perspectives on one city"
        },
        "body": [
          {
            "vi": "Diễn ra từ 26/9 đến 18/10/2026 tại phố đi bộ Đinh Tiên Hoàng, trưng bày giới thiệu 30 ảnh được chọn từ hơn 3.000 tác phẩm gửi về. Sự kiện nằm trong chuỗi hoạt động của Giải Marathon Quốc tế Hà Nội Techcombank mùa thứ năm, hướng tới kỷ niệm 72 năm Ngày Giải phóng Thủ đô.",
            "en": "Held from 26 September to 18 October 2026 along Đinh Tiên Hoàng pedestrian street, the display presented 30 photographs selected from more than 3,000 submissions. It formed part of the fifth Techcombank Hanoi International Marathon’s programme, marking the 72nd anniversary of the capital’s liberation."
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi phố đi bộ trở thành phòng triển lãm",
          "en": "When the pedestrian street becomes a gallery"
        },
        "body": [
          {
            "vi": "Không gian ngoài trời tạo ra cuộc gặp tự nhiên giữa nhiếp ảnh và đời sống. Những người đang dạo quanh hồ có thể dừng lại trước một khung hình về kiến trúc, hoạt động thể thao hay sinh hoạt bình thường của người dân. Mỗi bức ảnh vừa lưu lại một khoảnh khắc, vừa mở ra một góc nhìn khác về thành phố vốn đã quen thuộc.",
            "en": "The open-air setting created a natural encounter between photography and everyday life. People walking around the lake could pause before photographs of architecture, sport or ordinary residents. Each image preserved a moment while opening another perspective on a familiar city."
          },
          {
            "vi": "Một Hà Nội. Triệu bước tiến gợi nhắc rằng bản sắc đô thị không chỉ nằm trong những công trình nổi tiếng, mà còn được tạo nên từ những bước chân và câu chuyện của người sống cùng thành phố mỗi ngày.",
            "en": "One Hanoi. A Million Steps Forward is a reminder that urban identity resides not only in renowned monuments, but also in the footsteps and stories of the people who live alongside them every day."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "26 September–18 October 2026 | Đinh Tiên Hoàng pedestrian street, Hoàn Kiếm Lake, Hanoi | Past event."
          },
          {
            "vi": "",
            "en": "*Editorial note (not for publication): use the officially reported Đinh Tiên Hoàng location rather than the conflicting poster address.*"
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Hoàn Kiếm",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924656985,
    "views": 3290,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%91%20%C4%91i%20b%E1%BB%99%20%C4%90inh%20Ti%C3%AAn%20Ho%C3%A0ng%2C%20khu%20v%E1%BB%B1c%20H%E1%BB%93%20G%C6%B0%C6%A1m%2C%20H%C3%A0%20N%E1%BB%99i%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-11-thoi-thanh-xuan",
    "slug": "trien-lam-11-thoi-thanh-xuan",
    "title": {
      "vi": "Thời thanh xuân – Những ký ức đi qua Trường Sơn",
      "en": "The Years of Youth – Memories from the Trường Sơn Trails"
    },
    "excerpt": {
      "vi": "Có những năm tháng tuổi trẻ không được đo bằng những mùa hoa, mà bằng những lá thư, kỷ vật và dấu chân để lại trên những con đường lịch sử. Tại Bảo tàng Phụ nữ Việt Nam, trưng bày Thời thanh xuân từ Đường Trường Sơn đến Đường 1C huyền thoại đưa những ký ức ấy ",
      "en": "[COVER IMAGE] 833122633_122146220109089506_8562627098714829243_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-08-25",
    "endDate": "2026-10-25",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Thanh Xuân",
    "address": "Bảo tàng Phụ nữ Việt Nam, 36 Lý Thường Kiệt, Hà Nội",
    "openingHours": {
      "vi": "25/08 – 25/10/2026",
      "en": "25/08 – 25/10/2026"
    },
    "dates": "25/08 – 25/10/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "25/08–25/10/2026 | Bảo tàng Phụ nữ Việt Nam, 36 Lý Thường Kiệt, Hà Nội | Đã kết thúc.",
      "en": "25/08–25/10/2026 | Bảo tàng Phụ nữ Việt Nam, 36 Lý Thường Kiệt, Hà Nội | Đã kết thúc."
    },
    "heroImage": "assets/articles/drv-1Haeou4pCw2BcY.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1Haeou4pCw2BcY.jpg",
        "caption": "Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc."
      },
      {
        "src": "assets/articles/ext-07.jpg",
        "caption": "Không gian trưng bày, ảnh Người Hà Nội"
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Có những năm tháng tuổi trẻ không được đo bằng những mùa hoa, mà bằng những lá thư, kỷ vật và dấu chân để lại trên những con đường lịch sử. Tại Bảo tàng Phụ nữ Việt Nam, trưng bày Thời thanh xuân từ Đường Trường Sơn đến Đường 1C huyền thoại đưa những ký ức ấy trở lại với người xem.*",
            "en": "*[COVER IMAGE] 833122633_122146220109089506_8562627098714829243_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "",
            "en": "*Some years of youth are remembered not through seasons of blossoms, but through letters, keepsakes and traces left along historic roads. At the Vietnamese Women's Museum, the exhibition The Years of Youth, from the Trường Sơn Trail to the Legendary Route 1C brought those memories back into view.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Những trang đời phía sau lịch sử",
          "en": "Lives behind the history"
        },
        "body": [
          {
            "vi": "Diễn ra từ ngày 25/8 đến 25/10/2026, trưng bày giới thiệu hình ảnh, tài liệu và hiện vật gắn với thế hệ thanh niên xung phong trên hai tuyến đường lịch sử. Qua ba phần nội dung, câu chuyện về tuổi trẻ, tình đồng đội và những hy sinh trong chiến tranh được kể từ góc nhìn của những con người đã trực tiếp sống trong thời kỳ ấy.",
            "en": "Held from 25 August to 25 October 2026, the exhibition presented photographs, documents and objects associated with young volunteers on two historic routes. Across three thematic sections, stories of youth, comradeship and sacrifice were told through the experiences of those who lived through that period."
          },
          {
            "vi": "Giữa những tư liệu lịch sử, những món đồ đời thường mang một sức nặng riêng. Một kỷ vật có thể gợi nhắc về người đã sử dụng nó; một bức ảnh có thể mở ra câu hỏi về những cuộc đời ở phía bên kia khung hình. Những dấu vết nhỏ bé ấy giúp lịch sử trở nên gần với trải nghiệm của mỗi người hơn.",
            "en": "Among historical records, everyday possessions carry a particular weight. A keepsake can evoke the person who once used it; a photograph can invite questions about lives beyond the frame. Such seemingly modest traces bring history closer to personal experience."
          },
          {
            "vi": "![Không gian trưng bày, ảnh Người Hà Nội](assets/articles/ext-07.jpg)",
            "en": "![Exhibition space; Người Hà Nội](assets/articles/ext-07.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Để ký ức được tiếp tục lắng nghe",
          "en": "Keeping memory within reach"
        },
        "body": [
          {
            "vi": "Giá trị của việc trưng bày không chỉ nằm trong việc tái hiện một thời kỳ đã qua. Việc các nhân chứng chia sẻ câu chuyện và trao tặng kỷ vật góp phần gìn giữ ký ức cho những thế hệ chưa từng trải qua chiến tranh. Từ câu chuyện về một thế hệ, triển lãm cũng gợi mở cách chúng ta trân trọng đời sống bình yên của hiện tại.",
            "en": "The exhibition's value extended beyond revisiting a period of history. Through testimonies and donated objects, witnesses helped preserve memory for generations with no experience of war. In recalling another generation, the display also invites reflection on the everyday peace of the present."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "25 August–25 October 2026 | Vietnamese Women's Museum, 36 Lý Thường Kiệt Street, Hanoi | Past event."
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Thanh Xuân",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924657986,
    "views": 3050,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20Ph%E1%BB%A5%20n%E1%BB%AF%20Vi%E1%BB%87t%20Nam%2C%2036%20L%C3%BD%20Th%C6%B0%E1%BB%9Dng%20Ki%E1%BB%87t%2C%20H%C3%A0%20N%E1%BB%99i%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-12-sac-tam-2026",
    "slug": "trien-lam-12-sac-tam-2026",
    "title": {
      "vi": "Sắc Tâm 2026 – Khi sắc sơn mài gặp hương trầm chốn Văn Miếu",
      "en": "Sắc Tâm 2026 – Where Lacquer Meets Agarwood at the Temple of Literature"
    },
    "excerpt": {
      "vi": "Ở Văn Miếu – Quốc Tử Giám, giữa những mái ngói và hàng hiên mang dấu ấn của nhiều thế kỷ, Sắc Tâm 2026 mở ra một cuộc đối thoại thú vị giữa nghệ thuật sơn mài, trầm hương và không gian di sản. Từ sắc màu đến hương thơm, triển lãm gợi người xem trở về với nhịp ",
      "en": "[COVER IMAGE] 835304136_122146220103089506_4157900152006162434_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-10-03",
    "endDate": "2026-10-18",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Đống Đa",
    "address": "Nhà Tiền Đường, Văn Miếu – Quốc Tử Giám, 58 Quốc Tử Giám, Hà Nội",
    "openingHours": {
      "vi": "03/10 – 18/10/2026",
      "en": "03/10 – 18/10/2026"
    },
    "dates": "03/10 – 18/10/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "03–18/10/2026 | Nhà Tiền Đường, Văn Miếu – Quốc Tử Giám, 58 Quốc Tử Giám, Hà Nội | Đã kết thúc.",
      "en": "03–18/10/2026 | Nhà Tiền Đường, Văn Miếu – Quốc Tử Giám, 58 Quốc Tử Giám, Hà Nội | Đã kết thúc."
    },
    "heroImage": "assets/articles/drv-1Wzt0B1twDdoUa.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1Wzt0B1twDdoUa.jpg",
        "caption": "Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc."
      },
      {
        "src": "assets/articles/ext-08.webp",
        "caption": "Không gian Sắc Tâm 2026 tại Văn Miếu; ảnh Vietnam.vn"
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Ở Văn Miếu – Quốc Tử Giám, giữa những mái ngói và hàng hiên mang dấu ấn của nhiều thế kỷ, Sắc Tâm 2026 mở ra một cuộc đối thoại thú vị giữa nghệ thuật sơn mài, trầm hương và không gian di sản. Từ sắc màu đến hương thơm, triển lãm gợi người xem trở về với nhịp thưởng lãm chậm rãi hơn.*",
            "en": "*[COVER IMAGE] 835304136_122146220103089506_4157900152006162434_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "",
            "en": "*Among the centuries-old roofs and courtyards of the Temple of Literature, Sắc Tâm 2026 brought lacquer art, agarwood and heritage architecture into conversation. Moving between colour and scent, the exhibition invited a slower, more attentive kind of appreciation.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Sơn mài và chiều sâu của thời gian",
          "en": "Lacquer and the depth of time"
        },
        "body": [
          {
            "vi": "Từ ngày 3 đến 18/10/2026, trưng bày tại Nhà Tiền Đường giới thiệu 26 tác phẩm của 19 nghệ sĩ, trong dịp hướng tới kỷ niệm 950 năm Quốc Tử Giám (1076–2026). Hai chất liệu văn hóa gặp nhau trong một địa điểm gắn với truyền thống học vấn lâu đời của Thăng Long.",
            "en": "From 3 to 18 October 2026, the display in the Front Hall brought together 26 works by 19 artists as part of the celebrations marking 950 years of Quốc Tử Giám (1076–2026). Two cultural materials met in a place deeply associated with Thăng Long's scholarly traditions."
          },
          {
            "vi": "Sơn mài không chỉ quyến rũ bởi độ óng ánh trên bề mặt. Quá trình tạo lớp, mài và hoàn thiện mang đến chiều sâu mà người xem có thể cảm nhận qua sắc độ và biến đổi của ánh sáng. Vẻ đẹp ấy tạo nên một sự đồng điệu đặc biệt với những lớp thời gian hiện hữu trong kiến trúc Văn Miếu.",
            "en": "Lacquer's appeal goes beyond its lustrous surface. Layering, polishing and finishing produce a depth that can be perceived through changing tones and light. That quality resonates with the layers of time visible in the architecture of the Temple of Literature."
          },
          {
            "vi": "![Không gian Sắc Tâm 2026 tại Văn Miếu; ảnh Vietnam.vn](assets/articles/ext-08.webp)",
            "en": "![Sắc Tâm 2026 exhibition at the Temple of Literature; Vietnam.vn](assets/articles/ext-08.webp)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một cuộc gặp gỡ nhiều giác quan",
          "en": "An encounter through multiple senses"
        },
        "body": [
          {
            "vi": "Đặt cạnh tranh sơn mài, trầm hương mở rộng câu chuyện về vật liệu và sự tĩnh tại. Người thưởng lãm có thể suy ngẫm về mối liên hệ giữa cái nhìn, mùi hương và ký ức, cũng như cách mỗi chất liệu mang trong mình tri thức của con người. Sắc Tâm vì thế là một lát cắt đẹp về khả năng tiếp nối truyền thống bằng nghệ thuật hôm nay.",
            "en": "Alongside lacquer painting, agarwood extended the conversation about materials and stillness. Visitors could reflect on connections between sight, scent and memory, as well as the knowledge embedded in each material. Sắc Tâm offers a compelling example of how contemporary art can sustain a dialogue with tradition."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "3–18 October 2026 | Front Hall, Temple of Literature, 58 Quốc Tử Giám Street, Hanoi | Past event."
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Đống Đa",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924658986,
    "views": 2810,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Nh%C3%A0%20Ti%E1%BB%81n%20%C4%90%C6%B0%E1%BB%9Dng%2C%20V%C4%83n%20Mi%E1%BA%BFu%20%E2%80%93%20Qu%E1%BB%91c%20T%E1%BB%AD%20Gi%C3%A1m%2C%2058%20Qu%E1%BB%91c%20T%E1%BB%AD%20Gi%C3%A1m%2C%20H%C3%A0%20N%E1%BB%99i%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-13-festival-thu-ha-noi",
    "slug": "trien-lam-13-festival-thu-ha-noi",
    "title": {
      "vi": "Festival Thu Hà Nội – Một cuộc hẹn mùa thu vẫn còn bỏ ngỏ",
      "en": "Hanoi Autumn Festival – An Autumn Rendezvous Still on Hold"
    },
    "excerpt": {
      "vi": "[ẢNH BÌA – CẦN SỬA POSTER] 834500836_122146220031089506_6672875793821532719_n.jpg — Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc.",
      "en": "[COVER IMAGE – CORRECT POSTER] 834500836_122146220031089506_6672875793821532719_n.jpg — Event poster from the supplied collection; preserve original credits."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "sap-dien-ra",
    "startDate": "2026-12-22",
    "endDate": "2026-12-22",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Theo thông báo ban tổ chức",
      "en": "Check organiser announcement"
    },
    "district": "Hai Bà Trưng",
    "address": "Công viên Thống Nhất, Hà Nội",
    "openingHours": {
      "vi": "Đang chờ lịch công bố mới",
      "en": "Pending new dates"
    },
    "dates": "Tạm hoãn – chờ lịch mới",
    "schedule": {
      "vi": "Địa điểm dự kiến: Công viên Thống Nhất, Hà Nội | Trạng thái: Tạm hoãn, chưa xác nhận lịch mới (22/12/2026).",
      "en": "Địa điểm dự kiến: Công viên Thống Nhất, Hà Nội | Trạng thái: Tạm hoãn, chưa xác nhận lịch mới (22/12/2026)."
    },
    "heroImage": "assets/articles/drv-1vHfNU8drb4_dk.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1vHfNU8drb4_dk.jpg",
        "caption": "Festival Thu Hà Nội – Một cuộc hẹn mùa thu vẫn còn bỏ ngỏ"
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*[ẢNH BÌA – CẦN SỬA POSTER] 834500836_122146220031089506_6672875793821532719_n.jpg** — Poster tư liệu sự kiện trong kho ảnh nhóm; giữ credit gốc.*",
            "en": "*[COVER IMAGE – CORRECT POSTER] 834500836_122146220031089506_6672875793821532719_n.jpg** — Event poster from the supplied collection; preserve original credits.*"
          },
          {
            "vi": "*Từ hương cốm mới, những hàng cây nhuộm sắc nắng đến các làng nghề và câu chuyện phố phường, mùa thu từ lâu đã trở thành một phần bản sắc Hà Nội. Festival Thu Hà Nội 2026, được giới thiệu với tinh thần Hành trình cảm xúc, từng được chờ đợi như một dịp hội tụ những dấu ấn ấy. Tuy nhiên, lịch tổ chức đã được thông báo tạm hoãn.*",
            "en": "*From the fragrance of young green rice and sunlit avenues to craft villages and neighbourhood stories, autumn has long been part of Hanoi's identity. The 2026 Hanoi Autumn Festival, introduced under the theme A Journey of Emotions, was anticipated as a celebration of these traditions. Its scheduled dates, however, were officially postponed.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một ý tưởng dành riêng cho mùa thu Hà Nội",
          "en": "An idea shaped by Hanoi's autumn"
        },
        "body": [
          {
            "vi": "Theo kế hoạch đã công bố, lễ hội dự kiến diễn ra tại Công viên Thống Nhất với các hoạt động văn hóa, nghệ thuật, ẩm thực và giới thiệu sản phẩm làng nghề. Ý tưởng này hướng đến việc kể câu chuyện Hà Nội qua những trải nghiệm gần gũi với đời sống, thay vì chỉ qua các công trình và danh thắng quen thuộc.",
            "en": "Under the announced plan, the festival was to take place at Thống Nhất Park, featuring cultural and artistic activities, cuisine and craft-village products. The concept aimed to tell Hanoi's story through everyday cultural experiences rather than monuments and familiar landmarks alone."
          }
        ]
      },
      {
        "heading": {
          "vi": "Thông tin lịch tổ chức cần lưu ý",
          "en": "An important scheduling update"
        },
        "body": [
          {
            "vi": "Festival ban đầu được dự kiến tổ chức từ 25 đến 27/9/2026, sau đó chuyển sang 16 đến 18/10/2026. Thông báo giữa tháng Mười cho biết thời gian tổ chức tiếp tục được lùi. Tính đến ngày 22/12/2026, chưa tìm thấy lịch mới được xác nhận trong các nguồn đã đối chiếu. Vì vậy, những hoạt động trên chỉ nên được hiểu là nội dung dự kiến, không phải trải nghiệm đã diễn ra.",
            "en": "The festival was originally scheduled for 25–27 September 2026 and subsequently moved to 16–18 October. A mid-October announcement confirmed a further postponement. As of 22 December 2026, no confirmed replacement dates were found in the sources reviewed. The activities above should therefore be understood as plans, not as events that have taken place."
          },
          {
            "vi": "Với những ai mong chờ một ngày hội mùa thu, hãy tiếp tục theo dõi thông báo chính thức của thành phố và đơn vị tổ chức trước khi lên lịch tham dự.",
            "en": "Anyone looking forward to this autumn celebration should follow official announcements from the city and the organisers before making plans to attend."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "Proposed venue: Thống Nhất Park, Hanoi | Status: Postponed; new dates not confirmed (22 December 2026)."
          },
          {
            "vi": "",
            "en": "*Editorial note (not for publication): Only reuse the old poster after replacing the dates with “Postponed – awaiting a new announcement”. Imagery from a previous festival is illustrative and must not be labelled as the 2026 event.*"
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Hai Bà Trưng",
      "Hà Nội"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924659986,
    "views": 2570,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=%C4%90%E1%BB%8Ba%20%C4%91i%E1%BB%83m%20d%E1%BB%B1%20ki%E1%BA%BFn%3A%20C%C3%B4ng%20vi%C3%AAn%20Th%E1%BB%91ng%20Nh%E1%BA%A5t%2C%20H%C3%A0%20N%E1%BB%99i%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-14-giam-ruc-ro",
    "slug": "trien-lam-14-giam-ruc-ro",
    "title": {
      "vi": "Giám rực rỡ – Khi di sản trở thành mặt toan cho sáng tạo",
      "en": "Giám Rực Rỡ – When Heritage Becomes a Canvas for Creativity"
    },
    "excerpt": {
      "vi": "Di sản không nhất thiết chỉ được ngắm nhìn từ xa. Đôi khi, cách đến gần hơn với những không gian văn hóa lâu đời bắt đầu từ việc cầm một chiếc cọ, chọn một sắc màu và thử tạo ra điều của riêng mình. Giám rực rỡ, diễn ra tại Hồ Văn vào tháng Mười Một năm 2026, ",
      "en": "[COVER IMAGE] Open direct image — Exhibition of Giám rực rỡ workshop results; Temple of Literature"
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-11-21",
    "endDate": "2026-11-28",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Đống Đa",
    "address": "Hồ Văn, Văn Miếu – Quốc Tử Giám, Hà Nội",
    "openingHours": {
      "vi": "21/11 – 28/11/2026",
      "en": "21/11 – 28/11/2026"
    },
    "dates": "21/11 – 28/11/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "21–28/11/2026 | Hồ Văn, Văn Miếu – Quốc Tử Giám, Hà Nội | Workshop khai mạc: 21/11 | Đã kết thúc.",
      "en": "21–28/11/2026 | Hồ Văn, Văn Miếu – Quốc Tử Giám, Hà Nội | Workshop khai mạc: 21/11 | Đã kết thúc."
    },
    "heroImage": "assets/articles/ext-09.jpg",
    "gallery": [
      {
        "src": "assets/articles/ext-09.jpg",
        "caption": "Không gian trưng bày kết quả workshop Giám rực rỡ; Văn Miếu – Quốc Tử Giám"
      },
      {
        "src": "assets/articles/ext-10.jpg",
        "caption": "Một góc trưng bày Giám rực rỡ; nguồn Văn Miếu – Quốc Tử Giám."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Di sản không nhất thiết chỉ được ngắm nhìn từ xa. Đôi khi, cách đến gần hơn với những không gian văn hóa lâu đời bắt đầu từ việc cầm một chiếc cọ, chọn một sắc màu và thử tạo ra điều của riêng mình. Giám rực rỡ, diễn ra tại Hồ Văn vào tháng Mười Một năm 2026, là một lời mời như thế.*",
            "en": "*[COVER IMAGE] Open direct image** — Exhibition of Giám rực rỡ workshop results; Temple of Literature*"
          },
          {
            "vi": "",
            "en": "*Heritage need not be admired from a distance. Sometimes, getting closer to a historic cultural space begins with picking up a brush, choosing a colour and making something of one's own. Giám Rực Rỡ, held at Hồ Văn in November 2026, offered just such an invitation.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Những lớp màu gặp nhau bên Hồ Văn",
          "en": "Layers of colour beside Hồ Văn"
        },
        "body": [
          {
            "vi": "Trưng bày từ ngày 21 đến 28/11/2026 giới thiệu 60 tác phẩm của 16 nghệ sĩ, kết nối không gian Văn Miếu – Quốc Tử Giám với hoạt động sáng tạo của Viện Mỹ thuật, Trường Đại học Kiến trúc Hà Nội. Không chỉ dừng lại ở việc giới thiệu tác phẩm, chương trình còn dành chỗ cho các thực hành nghệ thuật trong ngày khai mạc 21/11.",
            "en": "The display, held from 21 to 28 November 2026, featured 60 works by 16 artists and linked the Temple of Literature's heritage setting with the creative work of the Institute of Fine Arts at Hanoi Architectural University. Alongside the exhibition, practical art activities were offered on opening day, 21 November."
          },
          {
            "vi": "Ba trải nghiệm mang tên Sắc màu tự do, Sắc màu chuyển động và Ánh vàng di sản lần lượt đưa người tham gia đến với vẽ trên mica, đổ màu trên toan và dát lá kim loại. Mỗi kỹ thuật có một đặc tính riêng: độ trong của mica, dòng chảy của màu hay hiệu ứng phản chiếu của lá kim loại đều có thể tạo nên những kết quả bất ngờ.",
            "en": "Three experiences, Free Colours, Colours in Motion and Heritage in Golden Light, introduced participants to painting on acrylic sheets, pouring colour onto canvas and applying metal leaf. Each technique has distinct qualities: the transparency of acrylic, the flow of paint and the reflective effects of metal leaf can all lead to unexpected results."
          },
          {
            "vi": "![Một góc trưng bày Giám rực rỡ; nguồn Văn Miếu – Quốc Tử Giám.](assets/articles/ext-10.jpg)",
            "en": "![A view of Giám Rực Rỡ; source: Temple of Literature.](assets/articles/ext-10.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Đi từ người xem đến người làm",
          "en": "From viewer to maker"
        },
        "body": [
          {
            "vi": "Điều hấp dẫn của một workshop không hẳn là tạo ra sản phẩm hoàn hảo, mà là khám phá cách chất liệu phản ứng với bàn tay và ý tưởng của mình. Giữa không gian Hồ Văn, những hoạt động sáng tạo như thế cho thấy di sản hoàn toàn có thể trở thành một điểm gặp gỡ giữa thế hệ trẻ, nghệ thuật đương đại và ký ức đô thị.",
            "en": "A workshop's appeal is not necessarily in producing a perfect object, but in discovering how materials respond to one's hands and ideas. In the setting of Hồ Văn, such activities show how heritage can become a meeting place for younger generations, contemporary art and urban memory."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "21–28 November 2026 | Hồ Văn, Temple of Literature, Hanoi | Opening workshops: 21 November | Past event."
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Đống Đa",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924660986,
    "views": 2330,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=H%E1%BB%93%20V%C4%83n%2C%20V%C4%83n%20Mi%E1%BA%BFu%20%E2%80%93%20Qu%E1%BB%91c%20T%E1%BB%AD%20Gi%C3%A1m%2C%20H%C3%A0%20N%E1%BB%99i%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "trien-lam-15-chuyen-dinh-trong-pho",
    "slug": "trien-lam-15-chuyen-dinh-trong-pho",
    "title": {
      "vi": "Chuyện Đình trong Phố – Một ngày chạm tay vào ký ức Phố Cổ",
      "en": "Stories of Communal Houses – Touching the Memories of the Old Quarter"
    },
    "excerpt": {
      "vi": "Nép mình sau những mặt phố tấp nập của Hà Nội là những ngôi đình và hội quán mang dấu ấn của các cộng đồng cư dân, nghề nghiệp và tín ngưỡng. Với Chuyện Đình trong Phố, những không gian tưởng chừng quen thuộc ấy được nhìn lại qua nghệ thuật và các hoạt động th",
      "en": "[COVER IMAGE] Open direct image — Promotional image for Stories of Communal Houses; source: Government News – Thăng Long."
    },
    "category": "trien-lam-workshop",
    "timeStatus": "mo-quanh-nam",
    "startDate": "2026-11-14",
    "endDate": "2026-11-28",
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Sự kiện đã kết thúc (xem tư liệu)",
      "en": "Past event (archival feature)"
    },
    "district": "Hoàn Kiếm",
    "address": "Hệ thống đình, hội quán Phố Cổ và các điểm kết nối tại Hà Nội",
    "openingHours": {
      "vi": "14/11 – 28/11/2026",
      "en": "14/11 – 28/11/2026"
    },
    "dates": "14/11 – 28/11/2026 (Đã kết thúc)",
    "schedule": {
      "vi": "14–28/11/2026 | Hệ thống đình, hội quán Phố Cổ và các điểm kết nối tại Hà Nội | Đã kết thúc. Các workshop được đề cập theo chương trình công bố.",
      "en": "14–28/11/2026 | Hệ thống đình, hội quán Phố Cổ và các điểm kết nối tại Hà Nội | Đã kết thúc. Các workshop được đề cập theo chương trình công bố."
    },
    "heroImage": "assets/articles/ext-11.jpg",
    "gallery": [
      {
        "src": "assets/articles/ext-11.jpg",
        "caption": "Hình ảnh tư liệu giới thiệu Chuyện Đình trong Phố; nguồn Cổng thông tin Chính phủ – Thăng Long."
      },
      {
        "src": "assets/articles/ext-12.jpg",
        "caption": "Một hình ảnh tư liệu khác của dự án; nguồn Cổng thông tin Chính phủ – Thăng Long."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Nép mình sau những mặt phố tấp nập của Hà Nội là những ngôi đình và hội quán mang dấu ấn của các cộng đồng cư dân, nghề nghiệp và tín ngưỡng. Với Chuyện Đình trong Phố, những không gian tưởng chừng quen thuộc ấy được nhìn lại qua nghệ thuật và các hoạt động thủ công.*",
            "en": "*[COVER IMAGE] Open direct image** — Promotional image for Stories of Communal Houses; source: Government News – Thăng Long.*"
          },
          {
            "vi": "",
            "en": "*Hidden behind Hanoi's busy street fronts are communal houses and assembly halls that bear traces of local communities, trades and beliefs. In Stories of Communal Houses, these familiar yet often overlooked spaces were reconsidered through art and hands-on craft activities.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một bản đồ sáng tạo giữa lòng phố cổ",
          "en": "A creative map in the heart of the Old Quarter"
        },
        "body": [
          {
            "vi": "Diễn ra từ ngày 14 đến 28/11/2026 trong khuôn khổ Lễ hội Thiết kế Sáng tạo Hà Nội, dự án do nghệ sĩ Nguyễn Thế Sơn giám tuyển kết nối 12 đình, hội quán cùng Văn Miếu – Quốc Tử Giám và chợ Đồng Xuân. Mỗi điểm đến mở ra một góc nhìn về mối quan hệ giữa không gian di sản và đời sống đô thị hôm nay.",
            "en": "Held from 14 to 28 November 2026 as part of the Hanoi Creative Design Festival, the project curated by artist Nguyễn Thế Sơn connected 12 communal houses and assembly halls with the Temple of Literature and Đồng Xuân Market. Each location offered a perspective on relationships between heritage spaces and contemporary urban life."
          },
          {
            "vi": "![Một hình ảnh tư liệu khác của dự án; nguồn Cổng thông tin Chính phủ – Thăng Long.](assets/articles/ext-12.jpg)",
            "en": "![Further project imagery; source: Government News – Thăng Long.](assets/articles/ext-12.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ mộc bản đến lụa và sơn mài",
          "en": "From woodblocks to silk and lacquer"
        },
        "body": [
          {
            "vi": "Trong chương trình công bố có trải nghiệm in, tô màu tranh mộc bản cùng nghệ sĩ Công Đạt tại đình Nam Hương; thực hành sơn mài tại đình Hà Vĩ với nhóm Nguyễn Tấn Phát; nhuộm khăn lụa Màu của nắng tại đình Hoa Lộc Thị, vẽ tranh lụa ở đình Yên Thái và trang trí quạt tại đình Xuân Phiến Thị. Những hoạt động này mở ra nhiều cách để khám phá nghề thủ công qua chính chất liệu và thao tác.",
            "en": "The announced programme included woodblock printing and colouring with artist Công Đạt at Nam Hương communal house; lacquer practice at Hà Vĩ with Nguyễn Tấn Phát's group; the Colours of Sunshine silk scarf dyeing activity at Hoa Lộc Thị; silk painting at Yên Thái; and fan decoration at Xuân Phiến Thị. These activities offered different ways to explore craftsmanship through materials and making."
          },
          {
            "vi": "Việc bước qua ngưỡng cửa một ngôi đình để học cách in một họa tiết hay làm quen với màu nhuộm cũng là dịp nhìn lại những địa điểm thường bị bỏ qua trong các chuyến dạo phố. Từ đó, những công trình di sản không chỉ hiện diện như dấu tích của quá khứ, mà còn là nơi phát sinh những trải nghiệm văn hóa mới.",
            "en": "Crossing the threshold of a communal house to print a motif or explore dyes offers a chance to reconsider places often overlooked on a city walk. Heritage buildings can thus be seen not only as traces of the past, but also as places where new cultural experiences emerge."
          }
        ]
      },
      {
        "heading": {
          "vi": "Event notebook",
          "en": "Event notebook"
        },
        "body": [
          {
            "vi": "",
            "en": "14–28 November 2026 | Old Quarter communal houses, assembly halls and connected locations in Hanoi | Past event. Workshops listed according to the announced programme."
          }
        ]
      }
    ],
    "visitorTips": [],
    "tags": [
      "Triển lãm",
      "Workshop",
      "Hoàn Kiếm",
      "Tư liệu 2026"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924661986,
    "views": 2090,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=H%E1%BB%87%20th%E1%BB%91ng%20%C4%91%C3%ACnh%2C%20h%E1%BB%99i%20qu%C3%A1n%20Ph%E1%BB%91%20C%E1%BB%95%20v%C3%A0%20c%C3%A1c%20%C4%91i%E1%BB%83m%20k%E1%BA%BFt%20n%E1%BB%91i%20t%E1%BA%A1i%20H%C3%A0%20N%E1%BB%99i%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "bao-tang-ha-noi",
    "slug": "bao-tang-ha-noi",
    "title": {
      "vi": "Bảo tàng Hà Nội – Nơi thời gian kể chuyện",
      "en": "Hanoi Museum – Where Time Tells Its Stories"
    },
    "excerpt": {
      "vi": "Giữa nhịp chuyển động của một thành phố không ngừng đổi thay, Bảo tàng Hà Nội hiện diện như một khoảng lặng, nơi ký ức của vùng đất nghìn năm văn hiến được gìn giữ và kể lại bằng ngôn ngữ của di sản.",
      "en": "[COVER IMAGE] (External reference – permission required) Government news portal – exterior photography — A panoramic view of Hanoi Museum beside its reflecting pool."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-1Ei2DBmt5oXl_s.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1Ei2DBmt5oXl_s.jpg",
        "caption": "Một góc không gian trưng bày bên trong bảo tàng."
      },
      {
        "src": "assets/articles/drv-132s7M1DY3rOPA.jpg",
        "caption": "Không gian trưng bày hiện vật gốm và đồ dùng qua các thời kỳ."
      },
      {
        "src": "assets/articles/drv-1wzIFPI-Oaf-2k.jpg",
        "caption": "Khách tham quan trước màn hình tái hiện hình ảnh phố xưa."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Giữa nhịp chuyển động của một thành phố không ngừng đổi thay, Bảo tàng Hà Nội hiện diện như một khoảng lặng, nơi ký ức của vùng đất nghìn năm văn hiến được gìn giữ và kể lại bằng ngôn ngữ của di sản.*",
            "en": "*[COVER IMAGE] (External reference – permission required) **Government news portal – exterior photography** — A panoramic view of Hanoi Museum beside its reflecting pool.*"
          },
          {
            "vi": "",
            "en": "*Amid the restless rhythms of a changing city, Hanoi Museum offers a space for reflection, where the memories of a thousand-year-old capital are preserved and retold through its heritage.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một dấu mốc của Thủ đô",
          "en": "A landmark for the capital"
        },
        "body": [
          {
            "vi": "Hà Nội không chỉ được nhận diện qua những mái nhà nhuốm màu thời gian hay những con phố rợp bóng cây. Bản sắc thành phố còn nằm trong những vật dụng của đời sống thường ngày, dấu tích kiến trúc và câu chuyện của các thế hệ đi trước. Bảo tàng Hà Nội là nơi những mảnh ký ức ấy được đặt cạnh nhau.",
            "en": "Hanoi is defined by more than its timeworn rooftops and tree-lined streets. Its identity also lives in everyday objects, architectural remains and the stories of earlier generations. Hanoi Museum brings these fragments of memory together."
          },
          {
            "vi": "Được thành lập năm 1982, bảo tàng đảm nhiệm việc nghiên cứu, sưu tầm, bảo quản và phát huy giá trị di sản của Thủ đô. Công trình hiện nay trên đường Phạm Hùng được khánh thành ngày 6/10/2010, nhân dịp Đại lễ 1.000 năm Thăng Long – Hà Nội. Dáng hình kim tự tháp ngược nổi bật giữa cảnh quan sân vườn đã trở thành một dấu ấn kiến trúc riêng của thành phố.",
            "en": "Founded in 1982, the museum researches, collects, preserves and interprets the capital’s heritage. Its current building on Pham Hung Street was inaugurated on 6 October 2010 to mark the millennium of Thang Long–Hanoi. Its inverted-pyramid silhouette, set within landscaped grounds, has become a distinctive architectural landmark."
          },
          {
            "vi": "![Một góc không gian trưng bày bên trong bảo tàng.](assets/articles/drv-1Ei2DBmt5oXl_s.jpg)",
            "en": "![A view inside the museum’s exhibition space.](assets/articles/drv-1Ei2DBmt5oXl_s.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Những câu chuyện dưới ánh đèn",
          "en": "Stories beneath the gallery lights"
        },
        "body": [
          {
            "vi": "Hệ thống trưng bày thường xuyên ra mắt tháng 2/2026 giới thiệu hơn 7.000 tư liệu và hiện vật, đưa người xem từ thiên nhiên và dấu tích cư dân cổ đến kinh đô Thăng Long, Hà Nội cận – hiện đại và những khát vọng tương lai. Có những câu chuyện được kể bằng hiện vật khảo cổ; có những ký ức được gợi lại qua một chiếc bát, một hình ảnh phố nghề hay một mái ngói đã đi qua nhiều thế kỷ.",
            "en": "The permanent exhibitions unveiled in February 2026 present more than 7,000 objects and documentary materials. They trace a journey from the natural environment and early settlements to ancient Thang Long, modern Hanoi and the city's aspirations for the future. Some stories are told through archaeology; others emerge from a bowl, an image of a craft street or a roof tile that has survived for centuries."
          },
          {
            "vi": "![Không gian trưng bày hiện vật gốm và đồ dùng qua các thời kỳ.](assets/articles/drv-132s7M1DY3rOPA.jpg)",
            "en": "![Gallery displays of ceramics and objects from different periods.](assets/articles/drv-132s7M1DY3rOPA.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Di sản trong đời sống hôm nay",
          "en": "Heritage in contemporary life"
        },
        "body": [
          {
            "vi": "Bảo tàng không chỉ gìn giữ quá khứ. Những triển lãm, hoạt động giáo dục, chương trình sáng tạo và phương thức trưng bày hiện đại mở ra cơ hội để công chúng tìm thấy mối liên hệ của riêng mình với lịch sử. Một phút dừng lại trước hiện vật cũng có thể trở thành khởi đầu cho hành trình hiểu hơn về Hà Nội.",
            "en": "The museum does more than conserve the past. Exhibitions, educational programmes, creative activities and contemporary interpretation offer visitors opportunities to discover their own connections with history. A moment spent observing a single object may be the beginning of a deeper understanding of Hanoi."
          },
          {
            "vi": "Rời bảo tàng, điều còn lại không nhất thiết là một niên biểu thuộc lòng. Đôi khi, đó là cảm giác thân thuộc trước những dấu tích tưởng chừng xa xôi — cảm giác rằng lịch sử của thành phố vẫn tiếp tục hiện diện trong đời sống quanh ta.",
            "en": "Leaving the museum, visitors need not carry away a memorised chronology. What may remain is an unexpected familiarity with seemingly distant traces of the past, and the sense that the city's history is still present in the life around us."
          },
          {
            "vi": "![Khách tham quan trước màn hình tái hiện hình ảnh phố xưa.](assets/articles/drv-1wzIFPI-Oaf-2k.jpg)",
            "en": "![A visitor in front of a screen presenting images of an earlier Hanoi.](assets/articles/drv-1wzIFPI-Oaf-2k.jpg)"
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924677995,
    "views": 98500,
    "featured": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-mot-bieu-tuong-kien-truc-giua-long-thu-do",
    "slug": "bao-tang-ha-noi-mot-bieu-tuong-kien-truc-giua-long-thu-do",
    "title": {
      "vi": "Một biểu tượng kiến trúc giữa lòng Thủ đô",
      "en": "An Architectural Landmark in the Heart of the Capital"
    },
    "excerpt": {
      "vi": "Có những câu chuyện không cần lời kể. Tại Bảo tàng Hà Nội, hình khối vươn rộng về phía trời, đường dốc mềm mại và ánh sáng đổ xuống khoảng thông tầng tự mình gợi nhắc một mối đối thoại giữa truyền thống với hiện đại.",
      "en": "[COVER IMAGE] (External reference – permission required) gmp Architekten – project photography — The overall architecture of Hanoi Museum – architectural reference photograph."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-1D8xXNez-GdHEN.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1D8xXNez-GdHEN.jpg",
        "caption": "Ánh sáng và cách bố trí tủ kính tại một không gian trưng bày."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Có những câu chuyện không cần lời kể. Tại Bảo tàng Hà Nội, hình khối vươn rộng về phía trời, đường dốc mềm mại và ánh sáng đổ xuống khoảng thông tầng tự mình gợi nhắc một mối đối thoại giữa truyền thống với hiện đại.*",
            "en": "*[COVER IMAGE] (External reference – permission required) **gmp Architekten – project photography** — The overall architecture of Hanoi Museum – architectural reference photograph.*"
          },
          {
            "vi": "",
            "en": "*Some stories need no words. At Hanoi Museum, floors that expand towards the sky, a sweeping ramp and light filtering into the atrium suggest a dialogue between tradition and modernity.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Hình dáng của một biểu tượng",
          "en": "The silhouette of a landmark"
        },
        "body": [
          {
            "vi": "Giữa không gian đô thị phía Tây Thủ đô, hình dáng kim tự tháp ngược tạo nên một điểm nhấn khác biệt. Công trình gồm bốn tầng nổi và hai tầng hầm, trên khu đất khoảng 5,4 ha. Theo giới thiệu của bảo tàng, thiết kế lấy cảm hứng từ hình tượng chùa Một Cột: một liên tưởng quen thuộc được diễn giải bằng hình khối đương đại thay vì sao chép nguyên vẹn kiến trúc cổ.",
            "en": "In western Hanoi's urban landscape, the inverted pyramid creates a striking landmark. The building has four floors above ground and two basement levels, set within approximately 5.4 hectares. The museum describes its design as inspired by the One Pillar Pagoda, a familiar cultural image reinterpreted through contemporary geometry rather than a literal reproduction."
          },
          {
            "vi": "Các tầng nhô ra dần về phía ngoài không chỉ tạo hiệu ứng thị giác. Theo đơn vị thiết kế gmp, chúng còn che bóng cho những tầng phía dưới và giúp hạn chế ánh nắng trực tiếp lên các hiện vật. Ở đây, thẩm mỹ và công năng trở thành hai phần của cùng một ý tưởng.",
            "en": "The projecting upper floors are more than a visual device. According to architects gmp, they shade lower levels and help shield exhibits from direct sunlight. Aesthetic form and practical function are therefore expressions of the same design idea."
          }
        ]
      },
      {
        "heading": {
          "vi": "Theo đường cong của thời gian",
          "en": "Following the curves of time"
        },
        "body": [
          {
            "vi": "Bên trong, đường dốc xoắn ốc ôm lấy khoảng thông tầng trung tâm. Bảo tàng liên hệ đường đi ấy với những vòng thành Cổ Loa, một cách đưa ký ức lịch sử vào trải nghiệm không gian. Người tham quan có thể nhìn lại sảnh và các tầng khác nhau khi di chuyển; công trình không ép mọi góc nhìn vào một trục cố định.",
            "en": "Inside, a spiral ramp embraces the central atrium. The museum associates its form with the ramparts of Co Loa, bringing historical memory into the experience of moving through space. Visitors can look back towards the entrance hall and other levels as they ascend, discovering the building from changing perspectives."
          },
          {
            "vi": "Ánh sáng từ mái, những khoảng mở và các đường cong khiến sự chuyển tiếp giữa các tầng trở thành một phần của hành trình thưởng lãm. Hãy thử dừng lại ở một khoảng nhìn xuống sảnh; ở đó, kiến trúc cũng trở thành một đối tượng để khám phá, không chỉ là lối dẫn tới hiện vật.",
            "en": "Light from above, open voids and gentle curves make the passage between levels part of the visitor experience. Pause at a point overlooking the hall: the architecture itself becomes an object of discovery, rather than simply a route to the exhibits."
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi kiến trúc cũng là một hiện vật",
          "en": "When architecture becomes an exhibit"
        },
        "body": [
          {
            "vi": "Sân vườn, mặt nước và khoảng xanh bao quanh công trình tạo nên sự cân bằng với khối hình mạnh mẽ. Bảo tàng vì thế không chỉ kể chuyện qua những gì trưng bày bên trong; chính không gian của nó cũng gợi mở câu hỏi về cách một thành phố gìn giữ bản sắc mà vẫn không ngừng đổi mới.",
            "en": "Gardens, water features and greenery balance the building's powerful geometry. Hanoi Museum tells its stories not only through the objects inside, but through a space that asks how a city can preserve its identity while continuing to evolve."
          },
          {
            "vi": "![Ánh sáng và cách bố trí tủ kính tại một không gian trưng bày.](assets/articles/drv-1D8xXNez-GdHEN.jpg)",
            "en": "![Lighting and the arrangement of display cases in a gallery.](assets/articles/drv-1D8xXNez-GdHEN.jpg)"
          },
          {
            "vi": "",
            "en": "Reference sources (editorial notes)"
          },
          {
            "vi": "",
            "en": "• Hanoi Museum – Building introduction"
          },
          {
            "vi": "",
            "en": "• gmp Architekten – Hanoi Museum"
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924678996,
    "views": 7920,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-di-qua-nghin-nam-lich-su-trong-mot-hanh-trin",
    "slug": "bao-tang-ha-noi-di-qua-nghin-nam-lich-su-trong-mot-hanh-trin",
    "title": {
      "vi": "Đi qua nghìn năm lịch sử trong một hành trình",
      "en": "A Thousand Years of History in a Single Journey"
    },
    "excerpt": {
      "vi": "Một chiếc trống đồng, một mảnh ngói hay một chiếc bát có thể nhỏ bé trước chiều dài lịch sử. Nhưng khi đặt chúng cạnh nhau, từng hiện vật trở thành dấu mốc trên hành trình tìm hiểu một vùng đất đã đi qua nhiều thiên niên kỷ.",
      "en": "[COVER IMAGE] DMA_1958.JPG — A gallery presenting objects from different periods."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-132s7M1DY3rOPA.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-132s7M1DY3rOPA.jpg",
        "caption": "Không gian trưng bày các hiện vật qua nhiều thời kỳ."
      },
      {
        "src": "assets/articles/drv-1zlwE_uZjH3uRi.jpg",
        "caption": "Các hiện vật trống đồng trong khu trưng bày."
      },
      {
        "src": "assets/articles/drv-1Qv1nvzK8HFpGP.jpg",
        "caption": "Các mảnh vật liệu kiến trúc trong tủ trưng bày."
      },
      {
        "src": "assets/articles/drv-1JyePKR9cG0OJs.jpg",
        "caption": "Nhóm hiện vật trang trí và đồ dùng trong không gian trưng bày."
      },
      {
        "src": "assets/articles/drv-1m7OP1lH4GsOnb.jpg",
        "caption": "Bảng giới thiệu thời Lý trong không gian trưng bày."
      },
      {
        "src": "assets/articles/drv-149fzc60BY_L20.jpg",
        "caption": "Dấu mốc trưng bày về thời Trần."
      },
      {
        "src": "assets/articles/drv-1NKp1K91G85xQ1.jpg",
        "caption": "Bảng giới thiệu giai đoạn Lê – Mạc."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Một chiếc trống đồng, một mảnh ngói hay một chiếc bát có thể nhỏ bé trước chiều dài lịch sử. Nhưng khi đặt chúng cạnh nhau, từng hiện vật trở thành dấu mốc trên hành trình tìm hiểu một vùng đất đã đi qua nhiều thiên niên kỷ.*",
            "en": "*[COVER IMAGE] **DMA_1958.JPG** — A gallery presenting objects from different periods.*"
          },
          {
            "vi": "",
            "en": "*A bronze drum, roof tile or bowl may seem small beside the expanse of history. Yet brought together, such objects become milestones on a journey through a land shaped over millennia.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Trước khi có tên Thăng Long",
          "en": "Before the name Thang Long"
        },
        "body": [
          {
            "vi": "Câu chuyện bắt đầu từ thiên nhiên và những cộng đồng cư dân sớm trên vùng châu thổ sông Hồng. Trên các lớp đất khảo cổ, dấu vết của công cụ, vật dụng và đời sống sinh hoạt giúp người xem hình dung cách con người dần tạo dựng nơi cư trú. Nhìn một hiện vật cổ, có thể bắt đầu từ câu hỏi rất giản dị: nó được làm ra để phục vụ điều gì?",
            "en": "The story begins with the natural landscape and early communities of the Red River Delta. Archaeological layers preserve traces of tools, objects and daily practices, allowing visitors to imagine how these communities established their homes. An ancient artifact invites a simple question: what was it made for?"
          },
          {
            "vi": "![Các hiện vật trống đồng trong khu trưng bày.](assets/articles/drv-1zlwE_uZjH3uRi.jpg)",
            "en": "![Bronze drums displayed together in the exhibition.](assets/articles/drv-1zlwE_uZjH3uRi.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ kinh đô đến thành phố",
          "en": "From ancient capital to modern city"
        },
        "body": [
          {
            "vi": "Sau những dấu tích ban đầu, hành trình đưa du khách qua các triều đại và biến chuyển của đời sống kinh kỳ. Một họa tiết trang trí kiến trúc, màu men trên chiếc bình hay những bức ảnh phố nghề có thể mở ra cả một câu chuyện về kỹ năng, thẩm mỹ và nếp sống. Những hiện vật ấy cùng nhau phác họa sự hình thành và biến đổi của đô thị.",
            "en": "After these early traces, the journey continues through dynastic history and the changing life of the capital. An architectural ornament, the glaze on a vase or photographs of craft streets can reveal stories about skills, aesthetics and everyday habits. Together, the objects sketch the emergence and transformation of an urban society."
          },
          {
            "vi": "![Các mảnh vật liệu kiến trúc trong tủ trưng bày.](assets/articles/drv-1Qv1nvzK8HFpGP.jpg)",
            "en": "![Architectural fragments presented in a display case.](assets/articles/drv-1Qv1nvzK8HFpGP.jpg)"
          },
          {
            "vi": "![Nhóm hiện vật trang trí và đồ dùng trong không gian trưng bày.](assets/articles/drv-1JyePKR9cG0OJs.jpg)",
            "en": "![Decorative and functional objects in the gallery.](assets/articles/drv-1JyePKR9cG0OJs.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Bảy chương của một thành phố",
          "en": "Seven chapters of a city"
        },
        "body": [
          {
            "vi": "Từ tháng 2/2026, hệ thống trưng bày thường xuyên của bảo tàng được giới thiệu với hơn 7.000 tư liệu, hiện vật. Bảy chủ đề chính là Thiên nhiên; Hành trình đến Thăng Long; Thăng Long thế kỷ XI–XVIII; Hà Nội thế kỷ XIX–XX; Chống Pháp xâm lược và kháng chiến chống Mỹ; Xây dựng chủ nghĩa xã hội; Hà Nội hướng tới tương lai. Mỗi chủ đề mang một nhịp kể khác nhau, từ cảnh quan vùng đất đến ký ức của các thế hệ.",
            "en": "Unveiled in February 2026, the museum’s permanent exhibitions bring together more than 7,000 objects and documentary materials. Seven themes cover Nature; Before Thang Long; Thang Long, 11th–18th Centuries; Hanoi, 19th–20th Centuries; Resistance against French colonialism and the war against the United States; Building Socialism; and Hanoi Towards the Future. Each offers a different narrative rhythm, from the landscape itself to the memories of generations."
          },
          {
            "vi": "Không nhất thiết phải đọc hết mọi bảng thuyết minh trong một chuyến đi. Hãy để một vài hiện vật thực sự giữ chân mình. Bởi lịch sử trở nên gần gũi nhất khi ta tìm thấy trong đó một câu hỏi liên quan đến cuộc sống hôm nay.",
            "en": "There is no need to read every interpretation panel in a single visit. Let a few objects hold your attention. History becomes most accessible when we find in it questions that still matter to our lives today."
          },
          {
            "vi": "![Bảng giới thiệu thời Lý trong không gian trưng bày.](assets/articles/drv-1m7OP1lH4GsOnb.jpg)",
            "en": "![An interpretation panel introducing the Ly dynasty.](assets/articles/drv-1m7OP1lH4GsOnb.jpg)"
          },
          {
            "vi": "![Dấu mốc trưng bày về thời Trần.](assets/articles/drv-149fzc60BY_L20.jpg)",
            "en": "![An exhibition panel on the Tran dynasty.](assets/articles/drv-149fzc60BY_L20.jpg)"
          },
          {
            "vi": "![Bảng giới thiệu giai đoạn Lê – Mạc.](assets/articles/drv-1NKp1K91G85xQ1.jpg)",
            "en": "![An exhibition panel introducing the Le–Mac period.](assets/articles/drv-1NKp1K91G85xQ1.jpg)"
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924679996,
    "views": 7610,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-khi-bao-tang-tro-thanh-khong-gian-sang-tao-c",
    "slug": "bao-tang-ha-noi-khi-bao-tang-tro-thanh-khong-gian-sang-tao-c",
    "title": {
      "vi": "Khi bảo tàng trở thành không gian sáng tạo của thế hệ trẻ",
      "en": "When Museums Become Creative Spaces for a New Generation"
    },
    "excerpt": {
      "vi": "Không phải lúc nào lịch sử cũng bắt đầu bằng một bài giảng. Đôi khi, nó bắt đầu từ ánh nhìn tò mò trước tủ kính, một câu hỏi về món đồ lạ hay khoảnh khắc dừng chân trước hình ảnh của Hà Nội một thời.",
      "en": "[COVER IMAGE] DSCF2918.JPG — A young visitor examining ceramic artifacts."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-1_yQ_tzObWvV0d.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1_yQ_tzObWvV0d.jpg",
        "caption": "Một khách tham quan trẻ quan sát hiện vật gốm."
      },
      {
        "src": "assets/articles/drv-1uhy-Vy-0oHkQ6.jpg",
        "caption": "Khách tham quan tại một góc photobooth trong bảo tàng."
      },
      {
        "src": "assets/articles/drv-1lfgeuOtS6lHVd.jpg",
        "caption": "Khách tham quan khám phá khu vực đồ chơi dân gian."
      },
      {
        "src": "assets/articles/drv-1KVgFEOZlgkrdy.jpg",
        "caption": "Tìm hiểu sản phẩm tại quầy lưu niệm."
      },
      {
        "src": "assets/articles/drv-1wzIFPI-Oaf-2k.jpg",
        "caption": "Khách tham quan trước màn hình trình chiếu hình ảnh phố xưa."
      },
      {
        "src": "assets/articles/drv-16aNbJ05_FaRl2.jpg",
        "caption": "Không gian trình chiếu tư liệu về nghề truyền thống."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Không phải lúc nào lịch sử cũng bắt đầu bằng một bài giảng. Đôi khi, nó bắt đầu từ ánh nhìn tò mò trước tủ kính, một câu hỏi về món đồ lạ hay khoảnh khắc dừng chân trước hình ảnh của Hà Nội một thời.*",
            "en": "*[COVER IMAGE] **DSCF2918.JPG** — A young visitor examining ceramic artifacts.*"
          },
          {
            "vi": "",
            "en": "*History does not always begin with a lecture. Sometimes it starts with a curious glance into a display case, a question about an unfamiliar object or a moment spent contemplating an image of Hanoi long ago.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một bảo tàng của những câu hỏi",
          "en": "A museum full of questions"
        },
        "body": [
          {
            "vi": "Với thế hệ trẻ, bảo tàng có thể là nơi gặp gỡ giữa những gì đã học và những điều chưa từng được nhìn thấy. Một món đồ gốm không chỉ có niên đại; hình dáng, cách trang trí và công dụng của nó gợi ra câu chuyện về người tạo tác và người từng sử dụng. Từ sự tò mò ấy, việc tìm hiểu lịch sử trở nên chủ động hơn.",
            "en": "For younger visitors, museums can connect familiar lessons with things they have never seen. A ceramic object has more than a date: its shape, decoration and purpose prompt questions about its makers and users. Such curiosity turns the exploration of history into an active experience."
          },
          {
            "vi": "![Khách tham quan tại một góc photobooth trong bảo tàng.](assets/articles/drv-1uhy-Vy-0oHkQ6.jpg)",
            "en": "![A visitor at one of the museum’s photobooth areas.](assets/articles/drv-1uhy-Vy-0oHkQ6.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ quan sát đến sáng tạo",
          "en": "From observation to creativity"
        },
        "body": [
          {
            "vi": "Không gian tái hiện phố nghề, sản phẩm thủ công và các hoạt động giáo dục mở ra những cách tiếp cận di sản gần gũi. Người xem có thể bắt đầu bằng một sản phẩm dân gian có màu sắc bắt mắt, tìm hiểu vật liệu và kỹ thuật, rồi liên hệ với những đồ vật vẫn hiện diện trong cuộc sống hiện đại. Các chương trình trải nghiệm và workshop, khi được tổ chức, tạo thêm cơ hội để thử sức với quy trình sáng tạo.",
            "en": "Recreated craft spaces, handmade objects and educational activities offer accessible ways to engage with heritage. Visitors might start with a brightly coloured traditional toy, explore its materials and techniques, then connect it to objects in contemporary life. Workshops and hands-on programmes, when scheduled, provide further opportunities to take part in creative processes."
          },
          {
            "vi": "![Khách tham quan khám phá khu vực đồ chơi dân gian.](assets/articles/drv-1lfgeuOtS6lHVd.jpg)",
            "en": "![A visitor exploring displays of traditional toys.](assets/articles/drv-1lfgeuOtS6lHVd.jpg)"
          },
          {
            "vi": "![Tìm hiểu sản phẩm tại quầy lưu niệm.](assets/articles/drv-1KVgFEOZlgkrdy.jpg)",
            "en": "![Exploring objects at the museum’s souvenir counter.](assets/articles/drv-1KVgFEOZlgkrdy.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Di sản tìm đường đến không gian số",
          "en": "Heritage finds its way into the digital world"
        },
        "body": [
          {
            "vi": "Công nghệ không thay thế cảm giác đứng trước hiện vật, nhưng có thể mở rộng hành trình khám phá. Màn hình trình chiếu giúp người xem tiếp cận thêm tư liệu và bối cảnh lịch sử. Với tour trực tuyến 360° do bảo tàng giới thiệu, công chúng cũng có thể tham quan một số không gian từ xa.",
            "en": "Technology cannot replace the experience of standing before a historical object, but it can extend the journey. Screen presentations provide additional visual material and historical context. The museum’s 360-degree virtual tour also enables audiences to explore selected spaces remotely."
          },
          {
            "vi": "Điều đáng quý nhất có lẽ là khi mỗi người tìm thấy cách kể riêng của mình về di sản. Một tấm ảnh, một câu chuyện chia sẻ với bạn bè hoặc một câu hỏi tiếp tục được tìm hiểu sau chuyến đi đều là những cách để lịch sử hiện diện trong hôm nay.",
            "en": "Perhaps the most valuable moment occurs when each visitor finds their own way of telling a heritage story. A photograph, a memory shared with friends or a question pursued after the visit can all help bring history into the present."
          },
          {
            "vi": "![Khách tham quan trước màn hình trình chiếu hình ảnh phố xưa.](assets/articles/drv-1wzIFPI-Oaf-2k.jpg)",
            "en": "![A visitor looking at a screen showing a historic streetscape.](assets/articles/drv-1wzIFPI-Oaf-2k.jpg)"
          },
          {
            "vi": "![Không gian trình chiếu tư liệu về nghề truyền thống.](assets/articles/drv-16aNbJ05_FaRl2.jpg)",
            "en": "![A projection space presenting materials about traditional crafts.](assets/articles/drv-16aNbJ05_FaRl2.jpg)"
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924680996,
    "views": 7300,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-gom-bat-trang-nhung-cau-chuyen-duoc-nung-qua",
    "slug": "bao-tang-ha-noi-gom-bat-trang-nhung-cau-chuyen-duoc-nung-qua",
    "title": {
      "vi": "Gốm Bát Tràng – Những câu chuyện được nung qua lửa",
      "en": "Bát Tràng Ceramics – Stories Fired in the Kiln"
    },
    "excerpt": {
      "vi": "Giữa nhịp sống nơi phố thị, những chiếc bát, chiếc chén quen thuộc đôi khi khiến ta quên rằng đằng sau chúng là cả một câu chuyện về đất, lửa và sự kiên nhẫn. Từ làng gốm ven sông Hồng đến không gian Bảo tàng Hà Nội, câu chuyện ấy vẫn chưa ngừng được kể.",
      "en": "[COVER IMAGE] DMA_1878.JPG — The story of Bát Tràng pottery in the museum exhibition."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-1dPpPLYrpFOgtF.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1dPpPLYrpFOgtF.jpg",
        "caption": "Câu chuyện làng gốm Bát Tràng trong không gian trưng bày."
      },
      {
        "src": "assets/articles/drv-1mbpSurZpLQDsi.jpg",
        "caption": "Hiện vật gốm được giới thiệu trong không gian lịch sử; đối chiếu nhãn để xác định niên đại và xuất xứ."
      },
      {
        "src": "assets/articles/drv-1K37zVmgczsEE7.jpg",
        "caption": "Chi tiết đồ dùng trong không gian tái hiện nếp sống Hà Nội."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Giữa nhịp sống nơi phố thị, những chiếc bát, chiếc chén quen thuộc đôi khi khiến ta quên rằng đằng sau chúng là cả một câu chuyện về đất, lửa và sự kiên nhẫn. Từ làng gốm ven sông Hồng đến không gian Bảo tàng Hà Nội, câu chuyện ấy vẫn chưa ngừng được kể.*",
            "en": "*[COVER IMAGE] **DMA_1878.JPG** — The story of Bát Tràng pottery in the museum exhibition.*"
          },
          {
            "vi": "",
            "en": "*Amid the rhythms of city life, the familiar bowls and cups on our tables can make us forget the story behind them: one of clay, fire and patience. From a pottery village beside the Red River to the galleries of Hanoi Museum, that story is still being told.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ một nắm đất đến dáng hình của đời sống",
          "en": "From a handful of clay to the shapes of everyday life"
        },
        "body": [
          {
            "vi": "Nằm bên dòng sông Hồng, Bát Tràng từ lâu đã là một trong những làng nghề gốm nổi tiếng của Hà Nội. Qua bàn tay người thợ, đất sét được nhào, tạo dáng, hong khô, trang trí, phủ men rồi đưa vào lò nung. Mỗi công đoạn đòi hỏi sự chính xác và một thứ kinh nghiệm khó có thể học chỉ qua sách vở: cách cảm nhận độ mềm của đất, độ dày của thành gốm và sự biến đổi của men khi gặp nhiệt.",
            "en": "Beside the Red River, Bát Tràng has long been one of Hanoi’s best-known pottery villages. In an artisan’s hands, clay is kneaded, shaped, dried, decorated, glazed and fired. Each stage demands precision and knowledge not easily learned from books, from judging the pliability of clay to understanding how glaze transforms in the heat."
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi sắc men trở thành ký ức",
          "en": "When glaze becomes memory"
        },
        "body": [
          {
            "vi": "Trong những tủ trưng bày ở Bảo tàng Hà Nội, gốm mở ra một cách đọc lịch sử rất khác. Những đường nét trang trí, nước men và dáng miệng bình cho thấy bàn tay con người không chỉ tạo ra vật dụng mà còn gửi gắm quan niệm về cái đẹp. Chiếc bát hiện diện trong bữa cơm, chiếc ấm bên câu chuyện trà, chiếc bình trong một góc nhà – những vật nhỏ bé có thể hé lộ cả một thế giới sinh hoạt.",
            "en": "Inside the museum’s display cases, ceramics offer a different way to read history. Ornament, glaze and the curves of a vessel reveal how human hands create not only useful objects but expressions of beauty. A bowl at a family meal, a teapot beside a conversation, a vase in a quiet corner: small objects can illuminate an entire world of daily life."
          },
          {
            "vi": "![Hiện vật gốm được giới thiệu trong không gian lịch sử; đối chiếu nhãn để xác định niên đại và xuất xứ.](assets/articles/drv-1mbpSurZpLQDsi.jpg)",
            "en": "![Ceramic objects in the historical gallery; consult their labels for dating and provenance.](assets/articles/drv-1mbpSurZpLQDsi.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Nghề cũ trong đời sống mới",
          "en": "An old craft in contemporary life"
        },
        "body": [
          {
            "vi": "Ngày nay, bên cạnh những kiểu dáng truyền thống, người thợ Bát Tràng tiếp tục tìm tòi sản phẩm phù hợp với nhịp sống đương đại. Điều đáng quý không chỉ là giữ lại hình thức của một món đồ, mà là duy trì tri thức chế tác đã được truyền từ thế hệ này sang thế hệ khác.",
            "en": "Today, alongside traditional forms, Bát Tràng artisans continue exploring designs suited to contemporary life. What matters is not simply preserving an object’s shape, but sustaining the craft knowledge handed down through generations."
          },
          {
            "vi": "Rời khỏi gian trưng bày, có lẽ ta sẽ nhìn chiếc chén trên bàn nhà mình bằng ánh mắt khác. Giữa lòng phố thị, một vật dụng tưởng chừng bình thường vẫn có thể là sợi dây nối chúng ta với làng nghề và ký ức của đất kinh kỳ.",
            "en": "Leaving the gallery, we may look differently at the cup on our own table. In the heart of the city, an apparently ordinary object can still connect us with a craft village and the memories of the old capital."
          },
          {
            "vi": "![Chi tiết đồ dùng trong không gian tái hiện nếp sống Hà Nội.](assets/articles/drv-1K37zVmgczsEE7.jpg)",
            "en": "![Everyday objects in a reconstruction of Hanoi life.](assets/articles/drv-1K37zVmgczsEE7.jpg)"
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924681997,
    "views": 6990,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-pho-nghe-ha-noi-nhung-ky-uc-an-sau-ten-pho",
    "slug": "bao-tang-ha-noi-pho-nghe-ha-noi-nhung-ky-uc-an-sau-ten-pho",
    "title": {
      "vi": "Phố nghề Hà Nội – Những ký ức ẩn sau tên phố",
      "en": "Hanoi’s Craft Streets – The Memories Behind Their Names"
    },
    "excerpt": {
      "vi": "Có những con phố mà chỉ cần đọc tên, ta đã có thể hình dung một âm thanh, một sắc màu hay mùi hương của Hà Nội xưa. Hàng Bạc, Hàng Mã, Hàng Thiếc… không đơn thuần là tên gọi trên bản đồ. Chúng là dấu vết của một đô thị được kiến tạo bởi bàn tay những người thợ",
      "en": "[COVER IMAGE] DMA_1881.JPG — A reconstruction of craft-street shops at Hanoi Museum."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-12UxY-DYvAECWE.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-12UxY-DYvAECWE.jpg",
        "caption": "Không gian tái hiện các cửa hàng phố nghề tại Bảo tàng Hà Nội."
      },
      {
        "src": "assets/articles/drv-1DsipBn5N5F7f8.jpg",
        "caption": "Tư liệu giới thiệu phố nghề Thăng Long – Hà Nội tại bảo tàng."
      },
      {
        "src": "assets/articles/drv-1qP0dCLKD8k_Ug.jpg",
        "caption": "Các sản phẩm kim loại và đồ trang sức trong gian tái hiện phố nghề."
      },
      {
        "src": "assets/articles/drv-1J_nkHfTYwMmqr.jpg",
        "caption": "Quầy dược liệu trong không gian tái hiện."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Có những con phố mà chỉ cần đọc tên, ta đã có thể hình dung một âm thanh, một sắc màu hay mùi hương của Hà Nội xưa. Hàng Bạc, Hàng Mã, Hàng Thiếc… không đơn thuần là tên gọi trên bản đồ. Chúng là dấu vết của một đô thị được kiến tạo bởi bàn tay những người thợ.*",
            "en": "*[COVER IMAGE] **DMA_1881.JPG** — A reconstruction of craft-street shops at Hanoi Museum.*"
          },
          {
            "vi": "",
            "en": "*Some street names evoke a sound, a colour or a scent of old Hanoi. Hàng Bạc, Hàng Mã and Hàng Thiếc are more than labels on a map: they are traces of a city shaped by artisans’ hands.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi tên phố mang tên nghề",
          "en": "When streets took the names of trades"
        },
        "body": [
          {
            "vi": "Trong quá trình hình thành và phát triển của Thăng Long, những người thợ từ các làng quê tụ hội về kinh thành, mang theo kỹ nghệ và tập quán buôn bán. Nhiều nghề tập trung thành từng tuyến phố, tạo nên hệ sinh thái giao thương với những cửa hiệu, xưởng thủ công và mái nhà liền kề. Bởi vậy, tên phố không chỉ giúp người ta tìm đường mà còn gợi nhớ nghề nghiệp từng hiện diện nơi đó.",
            "en": "As Thăng Long developed, artisans from surrounding villages settled in the capital, bringing their skills and trading practices. Many crafts clustered along particular streets, forming a commercial landscape of shops, workshops and adjoining homes. Street names thus did more than help people find their way: they recalled the trades once practised there."
          },
          {
            "vi": "![Tư liệu giới thiệu phố nghề Thăng Long – Hà Nội tại bảo tàng.](assets/articles/drv-1DsipBn5N5F7f8.jpg)",
            "en": "![Interpretive material on the craft streets of Thăng Long–Hanoi.](assets/articles/drv-1DsipBn5N5F7f8.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một đoạn phố có thể bước vào",
          "en": "A street you can step into"
        },
        "body": [
          {
            "vi": "Tại Bảo tàng Hà Nội, những mô hình cửa hiệu đưa câu chuyện ấy ra khỏi trang tư liệu. Ánh nhìn có thể dừng lại ở những món đồ giấy rực rỡ, lướt qua các sản phẩm kim loại rồi chậm lại trước một quầy dược liệu. Mỗi gian hàng gợi nhắc một nghề, đồng thời giúp hình dung mối liên hệ giữa hàng hóa, tập quán và nhu cầu đời sống của cư dân đô thị.",
            "en": "At Hanoi Museum, reconstructed shops bring these accounts beyond the pages of historical records. The eye moves from colourful paper objects to metalware, then slows at a display of medicinal ingredients. Each shop evokes a trade while illuminating the connections between goods, customs and the needs of urban residents."
          },
          {
            "vi": "Không gian tái hiện không thay thế trải nghiệm trên phố thật, nhưng đem đến một khoảng lặng cần thiết để quan sát những chi tiết thường bị bỏ qua giữa nhịp mua bán hối hả.",
            "en": "A reconstructed setting cannot replace the experience of the actual streets, but it offers a welcome pause in which to notice details easily missed amid the bustle of commerce."
          },
          {
            "vi": "![Các sản phẩm kim loại và đồ trang sức trong gian tái hiện phố nghề.](assets/articles/drv-1qP0dCLKD8k_Ug.jpg)",
            "en": "![Metal objects and jewellery in the reconstructed craft-street display.](assets/articles/drv-1qP0dCLKD8k_Ug.jpg)"
          },
          {
            "vi": "![Quầy dược liệu trong không gian tái hiện.](assets/articles/drv-1J_nkHfTYwMmqr.jpg)",
            "en": "![A medicinal-ingredients counter in the reconstructed setting.](assets/articles/drv-1J_nkHfTYwMmqr.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Phố đổi thay, tên gọi còn lại",
          "en": "The streets change; their names endure"
        },
        "body": [
          {
            "vi": "Nhiều phố hôm nay không còn chỉ buôn bán mặt hàng từng làm nên tên gọi của mình. Sự thay đổi ấy cũng là một phần của lịch sử đô thị. Nhưng khi biết câu chuyện phía sau từng cái tên, bước chân qua phố cổ sẽ có thêm một tầng ý nghĩa: ta không chỉ nhìn những mặt tiền, mà nhận ra lớp ký ức lao động vẫn âm thầm tồn tại trong bản đồ thành phố.",
            "en": "Many streets today no longer specialise exclusively in the products that gave them their names. Such change is itself part of urban history. Yet knowing the stories behind those names adds meaning to a walk through the Old Quarter: beyond the façades, we can recognise memories of labour still embedded in the city’s map."
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924682997,
    "views": 6680,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-mot-buoi-hen-voi-lich-su-tai-bao-tang-ha-noi",
    "slug": "bao-tang-ha-noi-mot-buoi-hen-voi-lich-su-tai-bao-tang-ha-noi",
    "title": {
      "vi": "Một buổi hẹn với lịch sử tại Bảo tàng Hà Nội",
      "en": "An Afternoon Appointment with History at Hanoi Museum"
    },
    "excerpt": {
      "vi": "Không cần rời khỏi thành phố để tìm một khoảng lặng cuối tuần. Một buổi ghé Bảo tàng Hà Nội có thể mở ra hành trình từ dấu tích cư dân cổ, kinh thành Thăng Long đến những câu chuyện phố nghề thân thuộc. Chỉ cần dành đủ thời gian để đi chậm.",
      "en": "[COVER IMAGE] DSCF2940.JPG — A visitor in front of projected images of Hanoi."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-1wzIFPI-Oaf-2k.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1wzIFPI-Oaf-2k.jpg",
        "caption": "Khách tham quan trước không gian trình chiếu hình ảnh Hà Nội."
      },
      {
        "src": "assets/articles/drv-1Ei2DBmt5oXl_s.jpg",
        "caption": "Một góc trưng bày chuyên đề lịch sử tại bảo tàng."
      },
      {
        "src": "assets/articles/drv-1_yQ_tzObWvV0d.jpg",
        "caption": "Dừng chân bên tủ trưng bày gốm để quan sát chi tiết hiện vật."
      },
      {
        "src": "assets/articles/drv-1Kzwmz92kibQHg.jpg",
        "caption": "Một góc giới thiệu sản phẩm lưu niệm."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Không cần rời khỏi thành phố để tìm một khoảng lặng cuối tuần. Một buổi ghé Bảo tàng Hà Nội có thể mở ra hành trình từ dấu tích cư dân cổ, kinh thành Thăng Long đến những câu chuyện phố nghề thân thuộc. Chỉ cần dành đủ thời gian để đi chậm.*",
            "en": "*[COVER IMAGE] **DSCF2940.JPG** — A visitor in front of projected images of Hanoi.*"
          },
          {
            "vi": "",
            "en": "*You need not leave the city to find a quiet weekend escape. A visit to Hanoi Museum can take you from the traces of early inhabitants and the historic capital of Thăng Long to familiar craft-street stories. All you need is enough time to slow down.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Bắt đầu từ những điều rộng lớn",
          "en": "Begin with the bigger picture"
        },
        "body": [
          {
            "vi": "Dành khoảng 20–30 phút đầu để quan sát tòa nhà, tìm sơ đồ và các khu trưng bày đang mở. Lối đi xoắn ốc là một phần đáng chú ý của kiến trúc bảo tàng; hãy tận hưởng sự chuyển tiếp giữa các tầng, nhưng luôn theo chỉ dẫn tại chỗ. Thay vì cố xem tất cả ngay lập tức, chọn một vài chủ đề lịch sử mình thật sự muốn tìm hiểu.",
            "en": "Spend the first 20–30 minutes looking at the building, finding the floor plan and checking which galleries are open. The spiral circulation is a noteworthy part of the museum’s architecture; enjoy moving between levels, while following on-site directions. Rather than rushing through everything, pick a few historical themes you genuinely want to explore."
          },
          {
            "vi": "![Một góc trưng bày chuyên đề lịch sử tại bảo tàng.](assets/articles/drv-1Ei2DBmt5oXl_s.jpg)",
            "en": "![A view of a historical exhibition at the museum.](assets/articles/drv-1Ei2DBmt5oXl_s.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Dành thời gian cho những chi tiết nhỏ",
          "en": "Make time for the small details"
        },
        "body": [
          {
            "vi": "Trong khoảng một giờ tiếp theo, hãy đọc nhãn của vài hiện vật tiêu biểu, ngắm kỹ chất liệu, hoa văn rồi thử liên hệ chúng với đời sống của người xưa. Sau đó, chuyển sang không gian giới thiệu văn hóa và phố nghề để cảm nhận một Hà Nội gần gũi hơn qua đồ dùng, hình ảnh và các câu chuyện về nghề thủ công. Nếu còn thời gian, ghé khu vực quà lưu niệm đang hoạt động để tìm một vật nhỏ mang dấu ấn chuyến đi.",
            "en": "During the next hour or so, read the labels of a few representative objects, look closely at their materials and patterns, and consider how they relate to past lives. Then move to the cultural and craft-street displays to encounter a more familiar Hanoi through everyday objects, images and stories of craftsmanship. If time allows, stop by the souvenir area, when open, for a small reminder of your visit."
          },
          {
            "vi": "![Dừng chân bên tủ trưng bày gốm để quan sát chi tiết hiện vật.](assets/articles/drv-1_yQ_tzObWvV0d.jpg)",
            "en": "![Pause by a ceramic display to study the objects in detail.](assets/articles/drv-1_yQ_tzObWvV0d.jpg)"
          },
          {
            "vi": "![Một góc giới thiệu sản phẩm lưu niệm.](assets/articles/drv-1Kzwmz92kibQHg.jpg)",
            "en": "![A view of the souvenir display.](assets/articles/drv-1Kzwmz92kibQHg.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Sổ tay trước khi lên đường",
          "en": "Practical information before you go"
        },
        "body": [
          {
            "vi": "Địa chỉ: đường Phạm Hùng, phường Từ Liêm, Hà Nội. Giờ tham quan ban ngày: 09:00–17:00, từ thứ Ba đến Chủ nhật; nghỉ thứ Hai. Theo thông báo ngày 11/9/2026, bảo tàng có lịch mở buổi tối 17:00–21:00 vào thứ Sáu và thứ Bảy; nên xác nhận trước khi đi. Giá vé thông thường theo thông báo: 50.000 đồng; trẻ em dưới 16 tuổi được miễn phí, học sinh/sinh viên và người từ đủ 60 tuổi thuộc nhóm giảm 50% theo điều kiện áp dụng. Mang giấy tờ chứng minh nếu cần. Thời lượng gợi ý: 2–3 giờ.",
            "en": "Address: Phạm Hùng Street, Từ Liêm Ward, Hanoi. Daytime opening hours: 9 am–5 pm, Tuesday to Sunday; closed Monday. An announcement dated 11 September 2026 lists evening opening from 5 pm to 9 pm on Fridays and Saturdays; confirm before visiting. Announced standard admission: VND 50,000; children under 16 enter free, while pupils/students and visitors aged 60 or above qualify for a 50% discount subject to applicable conditions. Bring evidence of eligibility if needed. Suggested visit length: two to three hours."
          },
          {
            "vi": "Hãy kiểm tra thông báo mới nhất của bảo tàng trước chuyến đi vì giờ mở cửa, triển lãm, giá vé và hoạt động có thể thay đổi. Một đôi giày thoải mái, chiếc điện thoại đủ pin và sự tò mò là những người bạn đồng hành hữu ích nhất.",
            "en": "Check the museum’s latest announcements before your visit, as opening hours, exhibitions, admission and programmes may change. Comfortable shoes, a charged phone and curiosity make excellent companions."
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924683997,
    "views": 6370,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-cuoi-tuan-cung-con-kham-pha-the-gioi-di-san",
    "slug": "bao-tang-ha-noi-cuoi-tuan-cung-con-kham-pha-the-gioi-di-san",
    "title": {
      "vi": "Cuối tuần cùng con khám phá thế giới di sản",
      "en": "A Weekend Exploring Heritage with Children"
    },
    "excerpt": {
      "vi": "Thay vì bắt đầu một buổi tham quan bằng câu hỏi con nhớ được bao nhiêu niên đại, hãy thử hỏi: con nhìn thấy gì? Ở Bảo tàng Hà Nội, sự tò mò của trẻ có thể là điểm khởi đầu cho một hành trình khám phá lịch sử đầy tự nhiên.",
      "en": "[COVER IMAGE] DMA_1881.JPG — A colourful craft-street reconstruction with details for children to discover."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-12UxY-DYvAECWE.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-12UxY-DYvAECWE.jpg",
        "caption": "Không gian phố nghề với nhiều chi tiết và màu sắc để trẻ quan sát."
      },
      {
        "src": "assets/articles/drv-1zlwE_uZjH3uRi.jpg",
        "caption": "Những hiện vật và tư liệu giúp bắt đầu cuộc trò chuyện về quá khứ."
      },
      {
        "src": "assets/articles/drv-1tqtZN2PJHBDOi.jpg",
        "caption": "Những món đồ giấy nhiều sắc màu trong không gian tái hiện phố nghề."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Thay vì bắt đầu một buổi tham quan bằng câu hỏi con nhớ được bao nhiêu niên đại, hãy thử hỏi: con nhìn thấy gì? Ở Bảo tàng Hà Nội, sự tò mò của trẻ có thể là điểm khởi đầu cho một hành trình khám phá lịch sử đầy tự nhiên.*",
            "en": "*[COVER IMAGE] **DMA_1881.JPG** — A colourful craft-street reconstruction with details for children to discover.*"
          },
          {
            "vi": "",
            "en": "*Rather than beginning a museum outing by asking how many dates a child can remember, try asking: what can you see? At Hanoi Museum, a child’s curiosity can be the beginning of a wonderfully natural encounter with history.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Biến chuyến đi thành một cuộc tìm kiếm",
          "en": "Turn the visit into a treasure hunt"
        },
        "body": [
          {
            "vi": "Trước khi tới bảo tàng, cha mẹ có thể cùng con chọn ba thứ muốn tìm: một con vật trong hoa văn, một vật dụng làm từ gốm và một món đồ chơi dân gian. Đến nơi, hãy để con tự quan sát rồi so sánh màu sắc, hình dáng, chất liệu. Khi con tìm thấy một hiện vật thú vị, đọc nhãn cùng con và thử đặt câu hỏi đồ vật đó từng được dùng vào việc gì.",
            "en": "Before heading to the museum, parents can choose three things to look for with their children: an animal in a decorative motif, a ceramic object and a folk toy. Once there, let the children observe and compare colours, shapes and materials. When they find something intriguing, read its label together and ask what it might once have been used for."
          },
          {
            "vi": "![Những hiện vật và tư liệu giúp bắt đầu cuộc trò chuyện về quá khứ.](assets/articles/drv-1zlwE_uZjH3uRi.jpg)",
            "en": "![Objects and interpretive materials that can spark conversations about the past.](assets/articles/drv-1zlwE_uZjH3uRi.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Học bằng một câu chuyện nhỏ",
          "en": "Learn through a little story"
        },
        "body": [
          {
            "vi": "Ở khu vực tái hiện phố nghề, người lớn có thể kể về những ngày Tết, món đồ chơi giấy hoặc một chiếc bát trên mâm cơm gia đình. Những câu chuyện gần gũi với trải nghiệm của trẻ thường dễ nhớ hơn cả một chuỗi sự kiện lịch sử. Nếu bảo tàng có chương trình giáo dục hoặc workshop đúng ngày tham quan, gia đình có thể đăng ký theo hướng dẫn của ban tổ chức.",
            "en": "In the craft-street reconstruction, adults can share stories about Tết celebrations, paper toys or a bowl on the family dinner table. Stories connected to children’s own experiences are often easier to remember than a sequence of historical events. If an educational programme or workshop is scheduled for your visit, families can register according to the organiser’s instructions."
          },
          {
            "vi": "![Những món đồ giấy nhiều sắc màu trong không gian tái hiện phố nghề.](assets/articles/drv-1tqtZN2PJHBDOi.jpg)",
            "en": "![Colourful paper objects in the craft-street reconstruction.](assets/articles/drv-1tqtZN2PJHBDOi.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một kỷ niệm nhỏ mang về nhà",
          "en": "Bring a little memory home"
        },
        "body": [
          {
            "vi": "Với trẻ nhỏ, một hành trình ngắn và vui vẻ quan trọng hơn việc đi hết mọi phòng. Hãy dành thời gian nghỉ khi cần, nhắc con không chạm hiện vật, giữ âm lượng vừa phải và chỉ chụp ảnh ở khu vực được phép. Cuối buổi, mỗi thành viên chọn một hình ảnh yêu thích để kể lại; về nhà, con có thể vẽ lại món đồ đã thấy hoặc viết một câu chuyện ngắn về nó.",
            "en": "For young children, a short, enjoyable visit matters more than seeing every room. Take breaks as needed, remind children not to touch objects, keep voices at a considerate level and photograph only where permitted. At the end, each family member can choose a favourite image and talk about it. At home, children might draw an object they saw or write a little story about it."
          },
          {
            "vi": "Điều đáng nhớ nhất của cuối tuần ấy có thể không phải một con số lịch sử, mà là khoảnh khắc cả nhà cùng dừng lại trước một món đồ và háo hức đặt câu hỏi về những người từng sống ở Hà Nội.",
            "en": "The weekend’s most memorable moment may not be a historical date, but the instant a family pauses together before an object and wonders about the people who once lived in Hanoi."
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924684997,
    "views": 6060,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-di-tim-dang-hinh-thang-long-tren-loi-xoan-oc",
    "slug": "bao-tang-ha-noi-di-tim-dang-hinh-thang-long-tren-loi-xoan-oc",
    "title": {
      "vi": "Đi tìm dáng hình Thăng Long trên lối xoắn ốc ngàn năm",
      "en": "In Search of Thăng Long Along a Spiral Through the Centuries"
    },
    "excerpt": {
      "vi": "Nếu một buổi chiều giữa nhịp sống hối hả, ai đó bất chợt hỏi nét hào hoa, trầm mặc của đất kinh kỳ bắt đầu từ đâu, có lẽ câu trả lời không chỉ nằm trong những pho sử. Nó đang hiện diện trên từng viên gạch, mảnh gốm và dấu tích còn lưu lại tại Bảo tàng Hà Nội.",
      "en": "[COVER IMAGE] DMA_1962.JPG — A historical gallery opening a journey back to Thăng Long."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-1Ei2DBmt5oXl_s.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1Ei2DBmt5oXl_s.jpg",
        "caption": "Góc trưng bày lịch sử gợi mở hành trình tìm về Thăng Long."
      },
      {
        "src": "assets/articles/drv-1M5eLAN5dH6mCf.jpg",
        "caption": "Tư liệu trong chủ đề Hành trình đến Thăng Long."
      },
      {
        "src": "assets/articles/drv-1zlwE_uZjH3uRi.jpg",
        "caption": "Dấu tích và hiện vật gợi mở đời sống của các cộng đồng xưa."
      },
      {
        "src": "assets/articles/drv-1m7OP1lH4GsOnb.jpg",
        "caption": "Không gian giới thiệu Thăng Long thời Lý."
      },
      {
        "src": "assets/articles/drv-149fzc60BY_L20.jpg",
        "caption": "Tư liệu giới thiệu Thăng Long thời Trần."
      },
      {
        "src": "assets/articles/drv-1NKp1K91G85xQ1.jpg",
        "caption": "Không gian giới thiệu Thăng Long thời Lê – Mạc."
      },
      {
        "src": "assets/articles/drv-1t7swUdln70WtO.jpg",
        "caption": "Chi tiết hiện vật đất nung trong khu trưng bày lịch sử."
      },
      {
        "src": "assets/articles/drv-1OT6vXge0Mk3HM.jpg",
        "caption": "Dấu tích vật liệu xây dựng được bảo tồn và trưng bày."
      },
      {
        "src": "assets/articles/drv-132s7M1DY3rOPA.jpg",
        "caption": "Một góc không gian lịch sử, nơi các dấu tích được gìn giữ cho người xem hôm nay."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Nếu một buổi chiều giữa nhịp sống hối hả, ai đó bất chợt hỏi nét hào hoa, trầm mặc của đất kinh kỳ bắt đầu từ đâu, có lẽ câu trả lời không chỉ nằm trong những pho sử. Nó đang hiện diện trên từng viên gạch, mảnh gốm và dấu tích còn lưu lại tại Bảo tàng Hà Nội.*",
            "en": "*[COVER IMAGE] **DMA_1962.JPG** — A historical gallery opening a journey back to Thăng Long.*"
          },
          {
            "vi": "",
            "en": "*If, on a busy afternoon, someone were to ask where the old capital’s elegance and quiet dignity began, the answer might be found beyond the history books. It lives in the bricks, ceramic fragments and traces of the past preserved at Hanoi Museum.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ đất phù sa đến mùa thu định đô",
          "en": "From alluvial plains to the autumn of a new capital"
        },
        "body": [
          {
            "vi": "Bước qua ngưỡng cửa tòa kiến trúc kim tự tháp ngược bên đường Phạm Hùng, nhịp phố xá dường như lùi lại. Lối đi xoắn ốc dẫn người xem lên những tầng trưng bày, nơi hai chủ đề Hành trình đến Thăng Long và Thăng Long thế kỷ XI–XVIII mở ra những lớp lịch sử nối tiếp nhau. Dưới ánh đèn, quá khứ hiện hình qua chất liệu và dấu tích đời thường, chứ không chỉ qua những mốc năm.",
            "en": "Crossing the threshold of the inverted-pyramid building on Phạm Hùng Street, the bustle of the city seems to recede. The spiral walkway leads visitors towards the galleries, where Journey to Thăng Long and Thăng Long from the 11th to the 18th Centuries unfold as successive layers of history. Under the lights, the past appears through materials and everyday traces, not merely dates."
          },
          {
            "vi": "Hành trình bắt đầu từ vùng châu thổ sông Hồng, nơi các cộng đồng cư dân cổ sinh sống, canh tác và dần tích lũy kỹ nghệ chế tác công cụ. Văn minh Đông Sơn đánh dấu một thời kỳ rực rỡ của kỹ thuật đúc đồng và đời sống văn hóa. Sau nhiều thế kỷ biến động, mùa thu năm 1010 trở thành một bước ngoặt: vua Lý Thái Tổ dời đô từ Hoa Lư về Đại La, đặt tên kinh đô mới là Thăng Long. Từ đó, vùng đất ven sông trở thành trung tâm chính trị và văn hóa quan trọng của quốc gia.",
            "en": "The journey begins in the Red River Delta, where early communities settled, farmed and gradually developed toolmaking skills. Đông Sơn civilisation marked a remarkable era in bronze casting and cultural life. After centuries of change, the autumn of 1010 brought a turning point: Emperor Lý Thái Tổ moved the capital from Hoa Lư to Đại La, naming it Thăng Long. The riverside settlement became a major political and cultural centre of the country."
          },
          {
            "vi": "![Tư liệu trong chủ đề Hành trình đến Thăng Long.](assets/articles/drv-1M5eLAN5dH6mCf.jpg)",
            "en": "![Interpretive material in the Journey to Thăng Long exhibition.](assets/articles/drv-1M5eLAN5dH6mCf.jpg)"
          },
          {
            "vi": "![Dấu tích và hiện vật gợi mở đời sống của các cộng đồng xưa.](assets/articles/drv-1zlwE_uZjH3uRi.jpg)",
            "en": "![Objects and traces that illuminate the lives of earlier communities.](assets/articles/drv-1zlwE_uZjH3uRi.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Ba lát cắt vương triều dưới ánh đèn",
          "en": "Three dynastic portraits under the gallery lights"
        },
        "body": [
          {
            "vi": "Thời Lý mở đầu với dáng hình một kinh đô đang định hình bản sắc. Những họa tiết sen, hình tượng rồng và nghệ thuật trang trí kiến trúc cho thấy vẻ thanh thoát đặc trưng của mỹ thuật thời kỳ này. Ở khoảng cách gần, người xem có thể nhận ra vẻ đẹp không chỉ đến từ tổng thể, mà còn từ từng đường cong và nét khắc nhỏ.",
            "en": "The Lý dynasty opens this part of the story with a capital shaping its identity. Lotus motifs, dragons and architectural ornament reveal the graceful qualities associated with the art of the period. Viewed closely, beauty emerges not only from the whole design but also from its delicate curves and incised details."
          },
          {
            "vi": "![Không gian giới thiệu Thăng Long thời Lý.](assets/articles/drv-1m7OP1lH4GsOnb.jpg)",
            "en": "![The exhibition section introducing Thăng Long under the Lý dynasty.](assets/articles/drv-1m7OP1lH4GsOnb.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ hào khí thời Trần đến đô thị thời Lê – Mạc",
          "en": "From the resolve of the Trần to the city of the Lê and Mạc"
        },
        "body": [
          {
            "vi": "Sang thời Trần, kinh thành đi qua những thử thách lớn của lịch sử, trong đó có ba cuộc kháng chiến chống quân Nguyên – Mông. Song bên cạnh ký ức về những biến động ấy là một đời sống vẫn tiếp tục vận động: kỹ nghệ thủ công, giao thương và những mối quan hệ của đô thị với các vùng lân cận.",
            "en": "Under the Trần dynasty, the capital faced major historical challenges, including three wars of resistance against the Mongol–Yuan invasions. Alongside these memories of upheaval, daily life continued to evolve through craftsmanship, trade and connections between the city and its surrounding regions."
          },
          {
            "vi": "Đến thời Lê – Mạc, những dấu tích kiến trúc và đồ gốm gợi mở một Thăng Long bề thế, với không gian cung đình và đời sống cư dân đô thị ngày càng đa dạng. Từng lớp thời kỳ chồng lên nhau, không xóa đi toàn bộ dấu vết trước đó, mà góp phần tạo nên diện mạo nhiều tầng của kinh đô.",
            "en": "In the Lê and Mạc periods, architectural remains and ceramics suggest a substantial capital with increasingly diverse courtly and urban life. One era layered upon another, not erasing every earlier trace but contributing to the complex character of the capital."
          },
          {
            "vi": "![Tư liệu giới thiệu Thăng Long thời Trần.](assets/articles/drv-149fzc60BY_L20.jpg)",
            "en": "![Interpretive material on Thăng Long during the Trần dynasty.](assets/articles/drv-149fzc60BY_L20.jpg)"
          },
          {
            "vi": "![Không gian giới thiệu Thăng Long thời Lê – Mạc.](assets/articles/drv-1NKp1K91G85xQ1.jpg)",
            "en": "![The exhibition section on Thăng Long under the Lê and Mạc dynasties.](assets/articles/drv-1NKp1K91G85xQ1.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi bàn tay người thợ xưa vẫn còn hơi ấm",
          "en": "Where the artisan’s touch still lingers"
        },
        "body": [
          {
            "vi": "Sức hút của những tủ kính không nhất thiết nằm ở sự đồ sộ. Một đường viền trên mảnh ngói, độ dày của viên gạch, vết hằn trên đất nung cũng đủ khiến ta dừng lại. Chúng nhắc rằng phía sau những công trình từng tạo dựng dáng hình kinh thành là những người thợ vô danh, những đôi tay đã lao động cùng đất và lửa.",
            "en": "The appeal of a display case need not lie in grandeur. The edge of a roof-tile fragment, the thickness of a brick or a mark in fired clay can be enough to make us stop. Each reminds us that behind the buildings that once shaped the capital were unnamed artisans, hands that worked with earth and fire."
          },
          {
            "vi": "![Chi tiết hiện vật đất nung trong khu trưng bày lịch sử.](assets/articles/drv-1t7swUdln70WtO.jpg)",
            "en": "![A detail of a terracotta object in the historical gallery.](assets/articles/drv-1t7swUdln70WtO.jpg)"
          },
          {
            "vi": "![Dấu tích vật liệu xây dựng được bảo tồn và trưng bày.](assets/articles/drv-1OT6vXge0Mk3HM.jpg)",
            "en": "![Preserved construction materials on display.](assets/articles/drv-1OT6vXge0Mk3HM.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Điều còn lại sau một vòng xoắn",
          "en": "What stays with us after the spiral"
        },
        "body": [
          {
            "vi": "Rời khỏi hành lang trưng bày, điều đọng lại có lẽ không phải danh sách triều đại cần ghi nhớ. Đó là cảm giác được nối gần hơn với một vùng đất đã đi qua hàng thiên niên kỷ. Một mảnh gốm vỡ hay viên gạch cũ nằm bình yên dưới ánh đèn không chỉ là dấu tích vật chất. Chúng gợi nhắc những lớp người, những công trình và những lựa chọn đã góp phần làm nên Hà Nội hôm nay.",
            "en": "Leaving the exhibition corridor, what stays with us may not be a list of dynasties to remember. It is a feeling of connection to a place shaped over millennia. A ceramic fragment or old brick resting quietly beneath a light is more than a material trace. It recalls the people, buildings and choices that helped make Hanoi what it is today."
          },
          {
            "vi": "Sổ tay thưởng lãm: chọn một vài tủ trưng bày để quan sát thật kỹ, đối chiếu niên đại trên nhãn hiện vật và dành thời gian đi theo lối xoắn ốc trong các khu vực được phép. Mỗi lần trở lại, ta có thể nhận ra một chi tiết từng bỏ lỡ.",
            "en": "Gallery notebook: choose a few displays to study closely, check the dates on object labels and take time to follow the spiral through permitted areas. With every return, you may notice a detail you missed before."
          },
          {
            "vi": "![Một góc không gian lịch sử, nơi các dấu tích được gìn giữ cho người xem hôm nay.](assets/articles/drv-132s7M1DY3rOPA.jpg)",
            "en": "![A historical gallery where traces of the past are preserved for today’s visitors.](assets/articles/drv-132s7M1DY3rOPA.jpg)"
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924685999,
    "views": 5750,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-hang-ma-ky-uc-tuoi-tho-trong-nhung-sac-mau-d",
    "slug": "bao-tang-ha-noi-hang-ma-ky-uc-tuoi-tho-trong-nhung-sac-mau-d",
    "title": {
      "vi": "Hàng Mã – Ký ức tuổi thơ trong những sắc màu dân gian",
      "en": "Hàng Mã – Childhood Memories in the Colours of Folk Tradition"
    },
    "excerpt": {
      "vi": "Chỉ một chút sắc đỏ của giấy, một chiếc đèn lồng và những hình thù sinh động cũng đủ gợi nhớ những mùa lễ hội đã qua. Trong góc phố nghề ở Bảo tàng Hà Nội, Hàng Mã hiện lên không chỉ như tên một con phố, mà như nơi lưu giữ ký ức của nhiều thế hệ.",
      "en": "[COVER IMAGE] DMA_1883.JPG — Colourful paper objects and toys in the craft-street reconstruction."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-1tqtZN2PJHBDOi.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1tqtZN2PJHBDOi.jpg",
        "caption": "Sắc màu đồ giấy và đồ chơi trong không gian tái hiện phố nghề."
      },
      {
        "src": "assets/articles/drv-1Jf7U7_m8WuXlk.jpg",
        "caption": "Tư liệu giới thiệu một góc phố nghề trong bảo tàng."
      },
      {
        "src": "assets/articles/drv-12UxY-DYvAECWE.jpg",
        "caption": "Toàn cảnh gian tái hiện cửa hàng phố nghề."
      },
      {
        "src": "assets/articles/drv-1lfgeuOtS6lHVd.jpg",
        "caption": "Khách tham quan quan sát những món đồ nhiều sắc màu."
      },
      {
        "src": "assets/articles/drv-1DlZ88GlPaTY1E.jpg",
        "caption": "Chi tiết trưng bày gợi nhắc sắc màu của đồ chơi và đồ trang trí dân gian."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Chỉ một chút sắc đỏ của giấy, một chiếc đèn lồng và những hình thù sinh động cũng đủ gợi nhớ những mùa lễ hội đã qua. Trong góc phố nghề ở Bảo tàng Hà Nội, Hàng Mã hiện lên không chỉ như tên một con phố, mà như nơi lưu giữ ký ức của nhiều thế hệ.*",
            "en": "*[COVER IMAGE] **DMA_1883.JPG** — Colourful paper objects and toys in the craft-street reconstruction.*"
          },
          {
            "vi": "",
            "en": "*A splash of red paper, a lantern and a few playful shapes are enough to recall festivals gone by. In Hanoi Museum’s craft-street setting, Hàng Mã appears as more than the name of a street: it is a keeper of memories across generations.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một con phố gắn với những mùa lễ hội",
          "en": "A street tied to the festival seasons"
        },
        "body": [
          {
            "vi": "Trong số những phố nghề của khu phố cổ, Hàng Mã gắn liền với nghề làm và buôn bán đồ giấy, từ vật phẩm phục vụ tín ngưỡng đến sản phẩm trang trí, đồ chơi theo mùa. Khi những dịp lễ hội đến, sắc màu của con phố lại thay đổi theo nhu cầu người dân. Ở đó, nghề thủ công và nhịp sinh hoạt văn hóa cùng đan cài vào đời sống đô thị.",
            "en": "Among the Old Quarter’s craft streets, Hàng Mã is associated with making and selling paper goods, from ritual objects to seasonal decorations and toys. As festivals approach, the street’s colours shift with residents’ needs. Here, craft and cultural rhythms weave themselves into urban life."
          },
          {
            "vi": "![Tư liệu giới thiệu một góc phố nghề trong bảo tàng.](assets/articles/drv-1Jf7U7_m8WuXlk.jpg)",
            "en": "![Interpretive material accompanying a reconstructed craft-street scene.](assets/articles/drv-1Jf7U7_m8WuXlk.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Những món đồ bé nhỏ, những miền ký ức dài",
          "en": "Little objects, long memories"
        },
        "body": [
          {
            "vi": "Bước vào không gian tái hiện tại bảo tàng, người xem bắt gặp những lớp giấy nhiều màu, các hình trang trí và hàng hóa được sắp đặt như bên một cửa hiệu. Sự hấp dẫn không chỉ nằm ở cảm giác thị giác. Những món đồ dân gian gợi lại niềm vui được chọn một vật nhỏ cho dịp Tết, sự háo hức của trẻ con trước ngày rằm và những bàn tay đã kiên nhẫn cắt, dán, uốn thành hình.",
            "en": "Entering the museum’s reconstruction, visitors encounter layers of coloured paper, decorative forms and wares arranged like a shopfront. Their appeal is not merely visual. These folk objects evoke the pleasure of choosing something for Tết, children’s excitement before the full-moon festival and the patient hands that cut, pasted and fashioned each form."
          },
          {
            "vi": "![Toàn cảnh gian tái hiện cửa hàng phố nghề.](assets/articles/drv-12UxY-DYvAECWE.jpg)",
            "en": "![A wider view of the reconstructed craft-street shop.](assets/articles/drv-12UxY-DYvAECWE.jpg)"
          },
          {
            "vi": "![Khách tham quan quan sát những món đồ nhiều sắc màu.](assets/articles/drv-1lfgeuOtS6lHVd.jpg)",
            "en": "![A visitor observing the colourful objects.](assets/articles/drv-1lfgeuOtS6lHVd.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Để sắc màu không chỉ còn trong ảnh",
          "en": "Keeping the colours alive beyond photographs"
        },
        "body": [
          {
            "vi": "Khi cách vui chơi và mua sắm thay đổi, những món đồ thủ công đứng trước cả cơ hội lẫn thách thức. Bảo tồn không có nghĩa là giữ nguyên mọi dáng hình, mà còn là hiểu câu chuyện của chất liệu, kỹ thuật và tập quán đã tạo ra chúng. Không gian bảo tàng giúp thế hệ trẻ có thêm một nơi để bắt đầu tìm hiểu những điều ấy.",
            "en": "As recreation and shopping habits change, handmade objects face both opportunities and challenges. Preservation does not mean keeping every form unchanged; it also means understanding the materials, techniques and customs that gave rise to them. The museum offers younger generations a place to begin discovering those stories."
          },
          {
            "vi": "Lần tới đi ngang Hàng Mã, hãy thử nhìn chậm hơn. Đằng sau một chiếc đèn hay món đồ giấy là câu chuyện về cách người Hà Nội tạo sắc màu cho các mùa lễ hội – một phần ký ức thành phố vẫn có thể hiện diện trong đời sống hôm nay.",
            "en": "Next time you pass Hàng Mã, look a little more closely. Behind a lantern or paper ornament lies a story of how Hanoians brought colour to their festival seasons: one of the city’s memories that can still find a place in contemporary life."
          },
          {
            "vi": "![Chi tiết trưng bày gợi nhắc sắc màu của đồ chơi và đồ trang trí dân gian.](assets/articles/drv-1DlZ88GlPaTY1E.jpg)",
            "en": "![Display details recalling the colours of folk toys and decorations.](assets/articles/drv-1DlZ88GlPaTY1E.jpg)"
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924686999,
    "views": 5440,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-banh-cuon-thanh-tri-ky-uc-ha-noi-tu-mot-mon-",
    "slug": "bao-tang-ha-noi-banh-cuon-thanh-tri-ky-uc-ha-noi-tu-mot-mon-",
    "title": {
      "vi": "Bánh cuốn Thanh Trì – Ký ức Hà Nội từ một món ăn bình dị",
      "en": "Thanh Trì Steamed Rice Rolls – A Taste of Hanoi’s Everyday Memory"
    },
    "excerpt": {
      "vi": "Hà Nội có những thức quà không cần trang trí cầu kỳ để trở thành ký ức. Một đĩa bánh cuốn mỏng, mềm, bên chút hành và bát nước chấm cũng đủ gợi về những buổi sáng chậm rãi của đất kinh kỳ. Từ một gian trưng bày ở Bảo tàng Hà Nội, câu chuyện bánh cuốn Thanh Trì",
      "en": "[COVER IMAGE] DMA_1893.JPG — The museum’s interpretive panel on Thanh Trì steamed rice rolls."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-15CEpFE7n1KnFy.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-15CEpFE7n1KnFy.jpg",
        "caption": "Bảng giới thiệu bánh cuốn Thanh Trì tại Bảo tàng Hà Nội."
      },
      {
        "src": "assets/articles/drv-1K37zVmgczsEE7.jpg",
        "caption": "Góc tái hiện đồ dùng gợi nhớ nếp ăn uống của người Hà Nội."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Hà Nội có những thức quà không cần trang trí cầu kỳ để trở thành ký ức. Một đĩa bánh cuốn mỏng, mềm, bên chút hành và bát nước chấm cũng đủ gợi về những buổi sáng chậm rãi của đất kinh kỳ. Từ một gian trưng bày ở Bảo tàng Hà Nội, câu chuyện bánh cuốn Thanh Trì lại được mở ra.*",
            "en": "*[COVER IMAGE] **DMA_1893.JPG** — The museum’s interpretive panel on Thanh Trì steamed rice rolls.*"
          },
          {
            "vi": "",
            "en": "*Some Hanoi delicacies need no elaborate presentation to become memories. A plate of thin, tender steamed rice rolls, a little shallot and a bowl of dipping sauce can recall unhurried mornings in the old capital. In a display at Hanoi Museum, the story of Thanh Trì rice rolls unfolds once again.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Nét tinh tế từ những điều giản dị",
          "en": "Refinement in simple things"
        },
        "body": [
          {
            "vi": "Gắn với vùng Thanh Trì, bánh cuốn là một thức quà quen thuộc trong văn hóa ẩm thực của người Hà Nội. Từ bột gạo, người làm bánh tráng từng lớp mỏng trên mặt vải căng phía trên nồi nước sôi. Sức nóng của hơi nước đưa lớp bột chuyển dần thành lá bánh mềm; bàn tay khéo léo nhấc bánh khỏi mặt vải, xếp lại và chuẩn bị cho người thưởng thức.",
            "en": "Associated with Thanh Trì, steamed rice rolls are a familiar element of Hanoi’s culinary culture. Using rice batter, the maker spreads a thin layer over a cloth stretched above a pot of boiling water. Rising steam transforms the batter into a tender sheet; practised hands lift it from the cloth, fold it and prepare it for serving."
          },
          {
            "vi": "Ở những thao tác tưởng như giản đơn ấy là kinh nghiệm được tích lũy qua nhiều năm: từ độ sánh của bột, nhiệt của hơi nước đến thời điểm lấy bánh. Bánh thường được thưởng thức cùng nước chấm và các thức ăn kèm phù hợp với nếp nhà hay cách làm của từng hàng.",
            "en": "Those apparently simple movements embody years of experience: the right batter consistency, the heat of the steam and the moment to remove the sheet. The rolls are often served with dipping sauce and accompaniments that vary by household or vendor."
          }
        ]
      },
      {
        "heading": {
          "vi": "Di sản bên mâm cơm",
          "en": "Heritage at the table"
        },
        "body": [
          {
            "vi": "Năm 2025, nghề làm bánh cuốn Thanh Trì được ghi danh vào Danh mục di sản văn hóa phi vật thể quốc gia. Sự ghi nhận ấy nhấn mạnh giá trị của kỹ năng, tri thức và tập quán được trao truyền, chứ không chỉ của món ăn đã hoàn thành. Một thức quà sáng trở thành điểm tựa để kể về lịch sử lao động, sinh hoạt và nghệ thuật ẩm thực của thành phố.",
            "en": "In 2025, Thanh Trì steamed rice roll-making was inscribed on Vietnam’s national list of intangible cultural heritage. The recognition highlights the value of transmitted skills, knowledge and practices, not merely the finished dish. A breakfast delicacy becomes a way to tell the story of labour, everyday life and culinary artistry in the city."
          },
          {
            "vi": "![Góc tái hiện đồ dùng gợi nhớ nếp ăn uống của người Hà Nội.](assets/articles/drv-1K37zVmgczsEE7.jpg)",
            "en": "![Reconstructed tableware evokes the dining customs of Hanoi.](assets/articles/drv-1K37zVmgczsEE7.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Giữ vị cũ trong nhịp sống mới",
          "en": "Preserving an old taste in a changing city"
        },
        "body": [
          {
            "vi": "Một món ăn sống được nhờ người tiếp tục làm và những người tiếp tục thưởng thức. Vì thế, việc tìm hiểu bánh cuốn trong bảo tàng không nhất thiết kết thúc khi ta rời gian trưng bày. Một lần ghé quán bánh, hỏi về cách tráng bánh hoặc chăm chú quan sát động tác của người thợ cũng là dịp để hiểu hơn di sản ấy.",
            "en": "A dish stays alive through those who continue making it and those who continue enjoying it. Understanding rice rolls in the museum need not end when we leave the gallery. A visit to a rice-roll shop, a question about the steaming technique or a moment watching the maker’s movements can deepen that understanding."
          },
          {
            "vi": "Có lẽ đó là vẻ đẹp kín đáo của Hà Nội: lịch sử không chỉ nằm trong những công trình lớn, mà còn hiện diện trong một món ăn nhỏ bé được gìn giữ qua nhiều thế hệ.",
            "en": "Perhaps that is part of Hanoi’s quiet beauty: history resides not only in great monuments, but also in a modest dish sustained across generations."
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924687999,
    "views": 5130,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-lua-van-phuc-det-ky-uc-kinh-ky-qua-tung-soi-",
    "slug": "bao-tang-ha-noi-lua-van-phuc-det-ky-uc-kinh-ky-qua-tung-soi-",
    "title": {
      "vi": "Lụa Vạn Phúc – Dệt ký ức kinh kỳ qua từng sợi tơ",
      "en": "Vạn Phúc Silk – Weaving the Capital’s Memory, Thread by Thread"
    },
    "excerpt": {
      "vi": "Có những di sản không gây ấn tượng bằng kích thước hay âm thanh. Chúng chạm đến người xem bằng độ óng của một dải vải, nhịp lặp của hoa văn và những sợi tơ nhỏ bé. Câu chuyện lụa Vạn Phúc là một di sản như thế.",
      "en": "[COVER IMAGE] DMA_1870.JPG — Interpretive material about Vạn Phúc silk weaving in the museum."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-1FDmLVw5u5SFDb.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1FDmLVw5u5SFDb.jpg",
        "caption": "Tư liệu giới thiệu nghề dệt lụa Vạn Phúc tại bảo tàng."
      },
      {
        "src": "assets/articles/drv-1PmSFRL7EL0mT5.jpg",
        "caption": "Câu chữ trình chiếu trong không gian giới thiệu văn hóa và làng nghề."
      },
      {
        "src": "assets/articles/drv-1VJSfkfF9tKaZN.jpg",
        "caption": "Hình ảnh trình chiếu trang phục truyền thống trong không gian văn hóa tại bảo tàng."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Có những di sản không gây ấn tượng bằng kích thước hay âm thanh. Chúng chạm đến người xem bằng độ óng của một dải vải, nhịp lặp của hoa văn và những sợi tơ nhỏ bé. Câu chuyện lụa Vạn Phúc là một di sản như thế.*",
            "en": "*[COVER IMAGE] **DMA_1870.JPG** — Interpretive material about Vạn Phúc silk weaving in the museum.*"
          },
          {
            "vi": "",
            "en": "*Some forms of heritage impress us not by their scale or sound, but through the sheen of cloth, the rhythm of a pattern and the delicacy of a thread. The story of Vạn Phúc silk is one such heritage.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Những đường tơ đi qua thời gian",
          "en": "Threads that travel through time"
        },
        "body": [
          {
            "vi": "Nằm ở vùng Hà Đông, Vạn Phúc từ lâu nổi tiếng với nghề dệt lụa. Qua quá trình chuẩn bị sợi, mắc sợi, dệt và hoàn thiện, những sợi tơ nhỏ bé kết hợp thành tấm vải mang đặc trưng về chất liệu và hoa văn. Mỗi kiểu dệt đòi hỏi người thợ hiểu kết cấu của sợi, sự căng trên khung dệt và nhịp điệu của từng thao tác.",
            "en": "In the Hà Đông area, Vạn Phúc has long been renowned for silk weaving. Through preparing yarn, arranging warp threads, weaving and finishing, tiny silk threads come together as fabric with distinctive textures and patterns. Each weave demands an understanding of yarn structure, loom tension and the rhythm of every movement."
          },
          {
            "vi": "Danh tiếng của lụa Vạn Phúc từng vươn ra ngoài Việt Nam, trong đó có dấu mốc giới thiệu tại triển lãm Marseille năm 1931. Qua những biến động của thời gian, nghề dệt vẫn là một phần bản sắc của làng.",
            "en": "The reputation of Vạn Phúc silk travelled beyond Vietnam, notably through its presentation at the 1931 Marseille exhibition. Through many changes, weaving has remained part of the village’s identity."
          },
          {
            "vi": "![Câu chữ trình chiếu trong không gian giới thiệu văn hóa và làng nghề.](assets/articles/drv-1PmSFRL7EL0mT5.jpg)",
            "en": "![Projected verse within the museum’s cultural and craft displays.](assets/articles/drv-1PmSFRL7EL0mT5.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi tấm vải kể chuyện về con người",
          "en": "When fabric tells a human story"
        },
        "body": [
          {
            "vi": "Ở Bảo tàng Hà Nội, câu chuyện làng nghề được đặt trong mạch văn hóa rộng hơn của Thủ đô. Đọc tư liệu về lụa Vạn Phúc, người xem có thể hình dung không chỉ sản phẩm, mà cả những nhịp lao động phía sau: lựa chọn chất liệu, tính toán hoa văn và dành nhiều thời gian để hoàn thiện từng tấm vải.",
            "en": "At Hanoi Museum, craft-village stories sit within the wider cultural narrative of the capital. Reading about Vạn Phúc silk, visitors can imagine not only the finished fabric but the labour behind it: choosing materials, planning patterns and giving each length of cloth the time it requires."
          },
          {
            "vi": "Năm 2023, nghề dệt lụa Vạn Phúc được ghi vào Danh mục di sản văn hóa phi vật thể quốc gia. Chính tri thức và kỹ thuật được người thợ tiếp nối qua các thế hệ làm nên giá trị bền lâu của nghề.",
            "en": "In 2023, Vạn Phúc silk weaving was inscribed on Vietnam’s national list of intangible cultural heritage. The knowledge and skills carried forward by generations of artisans are what give the craft its enduring value."
          },
          {
            "vi": "![Hình ảnh trình chiếu trang phục truyền thống trong không gian văn hóa tại bảo tàng.](assets/articles/drv-1VJSfkfF9tKaZN.jpg)",
            "en": "![Projected imagery of traditional clothing in the museum’s cultural gallery.](assets/articles/drv-1VJSfkfF9tKaZN.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Một tấm lụa, nhiều thế hệ",
          "en": "One piece of silk, many generations"
        },
        "body": [
          {
            "vi": "Trong đời sống hiện đại, lụa có thể tìm thấy những hình thức sử dụng mới, từ trang phục đến các sản phẩm thiết kế. Điều ấy không nhất thiết làm mất đi căn tính của làng nghề; ngược lại, nó đặt ra câu hỏi làm thế nào để kỹ thuật và câu chuyện của người thợ được gìn giữ ngay trong sự đổi thay.",
            "en": "In contemporary life, silk can find new uses, from clothing to designed objects. Such change need not diminish the village’s identity; instead, it asks how the techniques and stories of artisans can endure within change itself."
          },
          {
            "vi": "Khi ngắm một tấm lụa, hãy thử dành chút thời gian nhìn vào những đường sợi đan xen. Đôi khi, một ký ức của Hà Nội cũng được dệt nên như vậy: từ vô số điều nhỏ bé, kiên nhẫn và bền bỉ qua thời gian.",
            "en": "When looking at silk, take a moment to notice the interlacing threads. Sometimes a memory of Hanoi is woven in much the same way: out of countless small things, patiently and persistently brought together through time."
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924688999,
    "views": 4820,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ha-noi-mot-ngay-cham-vao-di-san-khi-nguoi-tre-tim-d",
    "slug": "bao-tang-ha-noi-mot-ngay-cham-vao-di-san-khi-nguoi-tre-tim-d",
    "title": {
      "vi": "Một ngày chạm vào di sản – Khi người trẻ tìm đến bảo tàng",
      "en": "A Day in Touch with Heritage – When Young People Visit the Museum"
    },
    "excerpt": {
      "vi": "Không phải mọi cuộc gặp với lịch sử đều bắt đầu từ một cuốn sách. Đôi khi, đó là khoảnh khắc dừng trước một tủ kính, đưa điện thoại lên lưu lại một chi tiết hoặc thử một thiết bị tương tác. Qua những khung hình tại Bảo tàng Hà Nội, di sản được nhìn từ một khoả",
      "en": "[COVER IMAGE] DSCF2940.JPG — A visitor framed by projected imagery of Hanoi."
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "mien-phi",
    "priceNote": {
      "vi": "Miễn phí tham quan (theo quy định hiện hành của bảo tàng)",
      "en": "Free admission (subject to current museum policy)"
    },
    "district": "Nam Từ Liêm",
    "address": "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội",
    "openingHours": {
      "vi": "08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Trưng bày thường xuyên 7.000+ hiện vật cùng các chuyên đề văn hoá Thăng Long – Hà Nội.",
      "en": "Permanent exhibition featuring 7,000+ artefacts and rotating Thang Long – Hanoi shows."
    },
    "heroImage": "assets/articles/drv-1wzIFPI-Oaf-2k.jpg",
    "gallery": [
      {
        "src": "assets/articles/drv-1wzIFPI-Oaf-2k.jpg",
        "caption": "Khung hình khách tham quan trong không gian trình chiếu về Hà Nội."
      },
      {
        "src": "assets/articles/drv-1EYjVd7sqrSUbw.jpg",
        "caption": "Một khung hình ghi nhận không gian và trải nghiệm tham quan."
      },
      {
        "src": "assets/articles/drv-1J0-sUYINhGp56.jpg",
        "caption": "Khách tham quan trải nghiệm thiết bị dạng ống nghe."
      },
      {
        "src": "assets/articles/drv-1_yQ_tzObWvV0d.jpg",
        "caption": "Hiện vật gốm nhìn từ cự ly gần."
      },
      {
        "src": "assets/articles/drv-1lfgeuOtS6lHVd.jpg",
        "caption": "Khách tham quan bên góc phố nghề tái hiện."
      },
      {
        "src": "assets/articles/drv-1Kzwmz92kibQHg.jpg",
        "caption": "Góc sản phẩm lưu niệm tại bảo tàng."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Overview"
        },
        "body": [
          {
            "vi": "*Không phải mọi cuộc gặp với lịch sử đều bắt đầu từ một cuốn sách. Đôi khi, đó là khoảnh khắc dừng trước một tủ kính, đưa điện thoại lên lưu lại một chi tiết hoặc thử một thiết bị tương tác. Qua những khung hình tại Bảo tàng Hà Nội, di sản được nhìn từ một khoảng cách gần gũi hơn.*",
            "en": "*[COVER IMAGE] **DSCF2940.JPG** — A visitor framed by projected imagery of Hanoi.*"
          },
          {
            "vi": "",
            "en": "*Not every encounter with history begins with a book. Sometimes it is a pause before a display case, a phone raised to capture a detail or a moment spent trying an interactive device. Through these images from Hanoi Museum, heritage comes into closer view.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khung hình thứ nhất: khoảng lặng giữa những tầng trưng bày",
          "en": "Frame one: a pause among the galleries"
        },
        "body": [
          {
            "vi": "Bên trong tòa nhà, những khoảng mở và lối di chuyển tạo cơ hội để người xem chọn nhịp đi riêng. Một chuyến tham quan không nhất thiết phải bắt đầu bằng việc cố ghi nhớ tất cả thông tin. Đôi khi, chỉ cần bước vào một gian, đọc vài dòng giới thiệu và để một chi tiết bất ngờ giữ chân mình.",
            "en": "Inside the building, open spaces and circulation routes offer visitors the chance to set their own pace. A museum visit need not begin with an attempt to remember everything. Sometimes it is enough to enter a gallery, read a few introductory lines and let an unexpected detail hold your attention."
          },
          {
            "vi": "![Một khung hình ghi nhận không gian và trải nghiệm tham quan.](assets/articles/drv-1EYjVd7sqrSUbw.jpg)",
            "en": "![A photograph capturing the museum setting and visitor experience.](assets/articles/drv-1EYjVd7sqrSUbw.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khung hình thứ hai: lắng nghe và quan sát",
          "en": "Frame two: listening and looking"
        },
        "body": [
          {
            "vi": "Trong bộ ảnh, một khách tham quan tiếp cận thiết bị dạng ống nghe; ở một khung hình khác, những hiện vật gốm nằm yên dưới ánh sáng. Sự đặt cạnh ấy cho thấy hai cách tiếp cận bảo tàng: khám phá những phương tiện diễn giải và quan sát trực tiếp dấu tích vật chất. Dù bằng phương tiện nào, điều quan trọng vẫn là những câu hỏi mà người xem tự đặt ra.",
            "en": "In this series, a visitor approaches a handset-style device; in another frame, ceramic objects rest beneath the lights. Placed together, they suggest two ways of engaging with the museum: exploring interpretive media and observing material traces firsthand. With either approach, what matters are the questions visitors ask themselves."
          },
          {
            "vi": "![Khách tham quan trải nghiệm thiết bị dạng ống nghe.](assets/articles/drv-1J0-sUYINhGp56.jpg)",
            "en": "![A visitor engaging with a handset-style device.](assets/articles/drv-1J0-sUYINhGp56.jpg)"
          },
          {
            "vi": "![Hiện vật gốm nhìn từ cự ly gần.](assets/articles/drv-1_yQ_tzObWvV0d.jpg)",
            "en": "![Ceramic objects viewed at close range.](assets/articles/drv-1_yQ_tzObWvV0d.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khung hình thứ ba: những sắc màu quen thuộc",
          "en": "Frame three: familiar colours"
        },
        "body": [
          {
            "vi": "Khi hành trình chuyển sang không gian phố nghề, những sắc màu của đồ giấy và cách sắp đặt như một cửa hiệu tạo nên điểm đối thoại với đời sống hiện tại. Người trẻ có thể bắt gặp ở đó những điều từng nghe từ ông bà, hoặc những hình ảnh chỉ mới biết qua phim, sách và mạng xã hội. Một bức ảnh lưu lại khoảnh khắc ấy cũng có thể trở thành lời mời tìm hiểu thêm.",
            "en": "As the journey moves into the craft-street setting, colourful paper wares and shop-like arrangements create a meeting point with contemporary life. Younger visitors may encounter things they have heard about from grandparents, or images previously known only through films, books and social media. A photograph of that moment can become an invitation to learn more."
          },
          {
            "vi": "![Khách tham quan bên góc phố nghề tái hiện.](assets/articles/drv-1lfgeuOtS6lHVd.jpg)",
            "en": "![A visitor beside the reconstructed craft-street display.](assets/articles/drv-1lfgeuOtS6lHVd.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khung hình cuối: đem câu chuyện ra khỏi bảo tàng",
          "en": "Final frame: taking the story beyond the museum"
        },
        "body": [
          {
            "vi": "Gần cuối hành trình, những sản phẩm lưu niệm gợi ý một cách mang theo dư âm của chuyến đi. Nhưng kỷ niệm không nhất thiết phải là món đồ mua về. Nó có thể là câu hỏi mới về một triều đại, một cuộc trò chuyện với gia đình hay quyết định tìm đến một làng nghề vào cuối tuần sau.",
            "en": "Towards the end of the journey, souvenir displays suggest one way to take a reminder home. But a memory need not be something purchased. It might be a new question about a dynasty, a conversation with family or a decision to visit a craft village the following weekend."
          },
          {
            "vi": "Bộ ảnh không kể thay người xem những gì họ phải cảm nhận. Nó chỉ ghi lại những cuộc gặp giữa không gian, hiện vật và con người. Từ đó, mỗi người có thể tự tìm thấy một cách để lịch sử trở nên gần hơn với cuộc sống của mình.",
            "en": "This photographic essay does not tell viewers what they must feel. It simply records encounters between spaces, objects and people. From there, everyone can find a way for history to become a little closer to their own life."
          },
          {
            "vi": "![Góc sản phẩm lưu niệm tại bảo tàng.](assets/articles/drv-1Kzwmz92kibQHg.jpg)",
            "en": "![The museum’s souvenir display.](assets/articles/drv-1Kzwmz92kibQHg.jpg)"
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Dành khoảng 1,5–2 giờ để đi hết các tầng trưng bày và khuôn viên ngoài trời.",
        "en": "Allow 1.5–2 hours to explore the galleries and outdoor grounds."
      },
      {
        "vi": "Bảo tàng đóng cửa vào Thứ Hai; nên kiểm tra lịch sự kiện chuyên đề trước khi đi.",
        "en": "Closed on Mondays; check temporary exhibition schedules before visiting."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Bảo tàng Hà Nội",
      "Nam Từ Liêm",
      "Di sản"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924690000,
    "views": 4510,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%C3%A0%20N%E1%BB%99i%20Ph%E1%BA%A1m%20H%C3%B9ng%20M%E1%BB%85%20Tr%C3%AC"
  },
  {
    "id": "bao-tang-ho-chi-minh",
    "slug": "bao-tang-ho-chi-minh",
    "title": {
      "vi": "Bảo tàng Hồ Chí Minh – Hành trình trở về lịch sử",
      "en": "Ho Chi Minh Museum – A Journey Back Through History"
    },
    "excerpt": {
      "vi": "Giữa lòng Hà Nội, nơi những con phố vẫn ngày ngày chuyển động theo nhịp sống hiện đại, có một không gian khiến người ta muốn bước chậm lại để lắng nghe câu chuyện của lịch sử. Bảo tàng Hồ Chí Minh không chỉ lưu giữ những tư liệu, hình ảnh và hiện vật về cuộc đ",
      "en": "Giữa lòng Hà Nội, nơi những con phố vẫn ngày ngày chuyển động theo nhịp sống hiện đại, có một không gian khiến người ta muốn bước chậm lại để lắng nghe câu chuyện của lịch sử. Bảo tàng Hồ Chí Minh không chỉ lưu giữ những tư liệu, hình ảnh và hiện vật về cuộc đ"
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Liên hệ trực tiếp bảo tàng để xác nhận mức vé hiện hành (miễn phí theo đối tượng quy định)",
      "en": "Confirm current ticket rates with the museum (free for eligible visitors)"
    },
    "district": "Ba Đình",
    "address": "Số 19 Ngọc Hà, phường Ba Đình, Hà Nội",
    "openingHours": {
      "vi": "08:00–12:00 & 14:00–16:30 (T3, T4, T5, T7, CN). Đóng cửa T2 và T6.",
      "en": "8:00–12:00 & 14:00–16:30 (Tue, Wed, Thu, Sat, Sun). Closed Mon & Fri."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Địa chỉ: Số 19 Ngọc Hà, phường Ba Đình, Hà Nội. Giờ mở cửa: Thứ Ba, thứ Tư, thứ Năm, thứ Bảy và Chủ nhật: Buổi sáng: 08:00–12:00. Buổi chiều: 14:00–16:30. Thứ Hai và thứ Sáu: Đóng cửa. Giá vé: Nên liên hệ trực tiếp bảo tàng để xác nhận mức vé và đối tượng áp dụng trước chuyến đi. Thời lượng gợi ý: Khoảng 1,5–2 giờ, tùy",
      "en": "Open to visitors year-round. Please verify opening days before visiting."
    },
    "heroImage": "assets/articles/doc-kixk3vv4ng1um2q.jpg",
    "gallery": [
      {
        "src": "assets/articles/doc-kixk3vv4ng1um2q.jpg",
        "caption": "Bảo tàng Hồ Chí Minh nhìn từ phía trước — Công trình kiến trúc mang hình tượng bông sen trắng giữa quần thể di tích Ba Đình."
      },
      {
        "src": "assets/articles/doc-kixxli303bgpte4.jpg",
        "caption": ""
      },
      {
        "src": "assets/articles/doc-kixhp38jueb359c.jpg",
        "caption": ""
      },
      {
        "src": "assets/articles/doc-kixkjawfcpcnxch.jpg",
        "caption": ""
      },
      {
        "src": "assets/articles/doc-kixqto4xaon9p5d.jpg",
        "caption": ""
      },
      {
        "src": "assets/articles/doc-kixq90hodfyr0bt.jpg",
        "caption": ""
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Giới thiệu"
        },
        "body": [
          {
            "vi": "*Giữa lòng Hà Nội, nơi những con phố vẫn ngày ngày chuyển động theo nhịp sống hiện đại, có một không gian khiến người ta muốn bước chậm lại để lắng nghe câu chuyện của lịch sử. Bảo tàng Hồ Chí Minh không chỉ lưu giữ những tư liệu, hình ảnh và hiện vật về cuộc đời Chủ tịch Hồ Chí Minh, mà còn mở ra hành trình nhìn lại những bước ngoặt lớn của dân tộc qua dấu chân của một con người đã dành trọn cuộc đời cho độc lập, tự do của đất nước.*",
            "en": "*Giữa lòng Hà Nội, nơi những con phố vẫn ngày ngày chuyển động theo nhịp sống hiện đại, có một không gian khiến người ta muốn bước chậm lại để lắng nghe câu chuyện của lịch sử. Bảo tàng Hồ Chí Minh không chỉ lưu giữ những tư liệu, hình ảnh và hiện vật về cuộc đời Chủ tịch Hồ Chí Minh, mà còn mở ra hành trình nhìn lại những bước ngoặt lớn của dân tộc qua dấu chân của một con người đã dành trọn cuộc đời cho độc lập, tự do của đất nước.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Bông sen trắng giữa lòng Ba Đình",
          "en": "Bông sen trắng giữa lòng Ba Đình"
        },
        "body": [
          {
            "vi": "Nằm tại số 19 Ngọc Hà, phường Ba Đình, Hà Nội, Bảo tàng Hồ Chí Minh là một điểm đến đặc biệt trong quần thể di tích lịch sử gắn liền với Chủ tịch Hồ Chí Minh. Công trình được khởi công xây dựng ngày 31/8/1985 và khánh thành vào ngày 19/5/1990, nhân dịp kỷ niệm 100 năm Ngày sinh của Người.",
            "en": "Nằm tại số 19 Ngọc Hà, phường Ba Đình, Hà Nội, Bảo tàng Hồ Chí Minh là một điểm đến đặc biệt trong quần thể di tích lịch sử gắn liền với Chủ tịch Hồ Chí Minh. Công trình được khởi công xây dựng ngày 31/8/1985 và khánh thành vào ngày 19/5/1990, nhân dịp kỷ niệm 100 năm Ngày sinh của Người."
          },
          {
            "vi": "Điều gây ấn tượng đầu tiên với khách tham quan chính là kiến trúc tòa nhà mang hình tượng một bông sen trắng. Không lựa chọn những đường nét trang trí cầu kỳ, công trình tạo dấu ấn bằng hình khối hiện đại, khỏe khoắn nhưng vẫn giữ được vẻ trang nghiêm và thanh thoát. Hình tượng hoa sen gợi nhắc đến cuộc đời giản dị, thanh cao của Chủ tịch Hồ Chí Minh, đồng thời thể hiện lòng thành kính và biết ơn của nhân dân Việt Nam đối với vị lãnh tụ kính yêu.",
            "en": "Điều gây ấn tượng đầu tiên với khách tham quan chính là kiến trúc tòa nhà mang hình tượng một bông sen trắng. Không lựa chọn những đường nét trang trí cầu kỳ, công trình tạo dấu ấn bằng hình khối hiện đại, khỏe khoắn nhưng vẫn giữ được vẻ trang nghiêm và thanh thoát. Hình tượng hoa sen gợi nhắc đến cuộc đời giản dị, thanh cao của Chủ tịch Hồ Chí Minh, đồng thời thể hiện lòng thành kính và biết ơn của nhân dân Việt Nam đối với vị lãnh tụ kính yêu."
          },
          {
            "vi": "Bước qua cánh cửa bảo tàng, người xem như bước vào một không gian khác, nơi những câu chuyện lịch sử được kể bằng hình ảnh, hiện vật, tư liệu và các tác phẩm nghệ thuật. Mỗi khu vực trưng bày là một lát cắt, góp phần tái hiện cuộc đời của",
            "en": "Bước qua cánh cửa bảo tàng, người xem như bước vào một không gian khác, nơi những câu chuyện lịch sử được kể bằng hình ảnh, hiện vật, tư liệu và các tác phẩm nghệ thuật. Mỗi khu vực trưng bày là một lát cắt, góp phần tái hiện cuộc đời của"
          },
          {
            "vi": "Bác trong mối liên hệ mật thiết với lịch sử dân tộc và thế giới.",
            "en": "Bác trong mối liên hệ mật thiết với lịch sử dân tộc và thế giới."
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ làng Sen đến hành trình tìm đường cứu nước",
          "en": "Từ làng Sen đến hành trình tìm đường cứu nước"
        },
        "body": [
          {
            "vi": "Câu chuyện về Chủ tịch Hồ Chí Minh bắt đầu từ quê hương Nghệ An, nơi Người sinh ra trong một gia đình nhà nho yêu nước. Những năm tháng tuổi thơ và quá trình học tập đã sớm hình thành trong Người tình yêu quê hương, đất nước cùng khát vọng tìm con đường giải phóng dân tộc khỏi ách đô hộ.",
            "en": "Câu chuyện về Chủ tịch Hồ Chí Minh bắt đầu từ quê hương Nghệ An, nơi Người sinh ra trong một gia đình nhà nho yêu nước. Những năm tháng tuổi thơ và quá trình học tập đã sớm hình thành trong Người tình yêu quê hương, đất nước cùng khát vọng tìm con đường giải phóng dân tộc khỏi ách đô hộ."
          },
          {
            "vi": "Năm 1911, người thanh niên Nguyễn Tất Thành rời bến cảng Nhà Rồng, bắt đầu hành trình tìm đường cứu nước. Qua nhiều quốc gia và châu lục, Người vừa lao động, vừa học tập, quan sát đời sống của nhân dân lao động và tìm hiểu những con đường đấu tranh giành độc lập. Những năm tháng bôn ba ấy không chỉ là hành trình vượt qua khoảng cách địa lý, mà còn là quá trình tìm tòi, nhận thức và lựa chọn con đường cách mạng cho dân tộc Việt Nam.",
            "en": "Năm 1911, người thanh niên Nguyễn Tất Thành rời bến cảng Nhà Rồng, bắt đầu hành trình tìm đường cứu nước. Qua nhiều quốc gia và châu lục, Người vừa lao động, vừa học tập, quan sát đời sống của nhân dân lao động và tìm hiểu những con đường đấu tranh giành độc lập. Những năm tháng bôn ba ấy không chỉ là hành trình vượt qua khoảng cách địa lý, mà còn là quá trình tìm tòi, nhận thức và lựa chọn con đường cách mạng cho dân tộc Việt Nam."
          },
          {
            "vi": "Tại không gian trưng bày, những hình ảnh, tài liệu và hiện vật gắn với chặng đường hoạt động của Người giúp khách tham quan hình dung rõ hơn những khó khăn, thử thách mà người thanh niên yêu nước đã trải qua. Từ một người ra đi với khát vọng tìm đường cứu nước, Nguyễn Ái Quốc từng bước trở thành người chiến sĩ cách mạng, góp phần chuẩn bị những điều kiện quan trọng cho sự ra đời của Đảng Cộng sản Việt Nam.",
            "en": "Tại không gian trưng bày, những hình ảnh, tài liệu và hiện vật gắn với chặng đường hoạt động của Người giúp khách tham quan hình dung rõ hơn những khó khăn, thử thách mà người thanh niên yêu nước đã trải qua. Từ một người ra đi với khát vọng tìm đường cứu nước, Nguyễn Ái Quốc từng bước trở thành người chiến sĩ cách mạng, góp phần chuẩn bị những điều kiện quan trọng cho sự ra đời của Đảng Cộng sản Việt Nam."
          },
          {
            "vi": "![](assets/articles/doc-kixxli303bgpte4.jpg)",
            "en": "![](assets/articles/doc-kixxli303bgpte4.jpg)"
          },
          {
            "vi": "![](assets/articles/doc-kixhp38jueb359c.jpg)",
            "en": "![](assets/articles/doc-kixhp38jueb359c.jpg)"
          },
          {
            "vi": "![](assets/articles/doc-kixkjawfcpcnxch.jpg)",
            "en": "![](assets/articles/doc-kixkjawfcpcnxch.jpg)"
          },
          {
            "vi": "*Tư liệu, hình ảnh về thời niên thiếu và quê hương của Chủ tịch Hồ Chí Minh.*",
            "en": "*Tư liệu, hình ảnh về thời niên thiếu và quê hương của Chủ tịch Hồ Chí Minh.*"
          },
          {
            "vi": "![](assets/articles/doc-kixqto4xaon9p5d.jpg)",
            "en": "![](assets/articles/doc-kixqto4xaon9p5d.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Những dấu mốc làm nên bước ngoặt của dân tộc",
          "en": "Những dấu mốc làm nên bước ngoặt của dân tộc"
        },
        "body": [
          {
            "vi": "Một trong những nội dung quan trọng của bảo tàng là tái hiện quá trình Chủ tịch Hồ Chí Minh trở về lãnh đạo cách mạng Việt Nam, gắn với những sự kiện có ý nghĩa quyết định đối với vận mệnh đất nước.",
            "en": "Một trong những nội dung quan trọng của bảo tàng là tái hiện quá trình Chủ tịch Hồ Chí Minh trở về lãnh đạo cách mạng Việt Nam, gắn với những sự kiện có ý nghĩa quyết định đối với vận mệnh đất nước."
          },
          {
            "vi": "Năm 1941, sau nhiều năm hoạt động ở nước ngoài, Người trở về Tổ quốc, trực tiếp lãnh đạo phong trào cách mạng. Tại Pác Bó, Cao Bằng, những hoạt động cách mạng được triển khai trong điều kiện vô cùng gian khó. Từ đây, phong trào đấu tranh giải phóng dân tộc từng bước phát triển, tạo tiền đề cho thắng lợi của Cách mạng Tháng Tám năm 1945.",
            "en": "Năm 1941, sau nhiều năm hoạt động ở nước ngoài, Người trở về Tổ quốc, trực tiếp lãnh đạo phong trào cách mạng. Tại Pác Bó, Cao Bằng, những hoạt động cách mạng được triển khai trong điều kiện vô cùng gian khó. Từ đây, phong trào đấu tranh giải phóng dân tộc từng bước phát triển, tạo tiền đề cho thắng lợi của Cách mạng Tháng Tám năm 1945."
          },
          {
            "vi": "Ngày 2/9/1945, tại Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa. Đây không chỉ là dấu mốc quan trọng trong lịch sử Việt Nam mà còn là thời khắc khẳng định quyền tự do, độc lập của một dân tộc sau nhiều năm đấu tranh.",
            "en": "Ngày 2/9/1945, tại Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa. Đây không chỉ là dấu mốc quan trọng trong lịch sử Việt Nam mà còn là thời khắc khẳng định quyền tự do, độc lập của một dân tộc sau nhiều năm đấu tranh."
          },
          {
            "vi": "Những hình ảnh và tư liệu về giai đoạn này giúp người xem hiểu rõ hơn giá trị của độc lập, tự do và những hy sinh mà các thế hệ người Việt Nam đã trải qua để giành lại quyền làm chủ đất nước.",
            "en": "Những hình ảnh và tư liệu về giai đoạn này giúp người xem hiểu rõ hơn giá trị của độc lập, tự do và những hy sinh mà các thế hệ người Việt Nam đã trải qua để giành lại quyền làm chủ đất nước."
          },
          {
            "vi": "![](assets/articles/doc-kixq90hodfyr0bt.jpg)",
            "en": "![](assets/articles/doc-kixq90hodfyr0bt.jpg)"
          },
          {
            "vi": "*[ẢNH ] Tư liệu về hoạt động cách mạng của Chủ tịch Hồ Chí Minh tại Pác Bó.*",
            "en": "*[ẢNH ] Tư liệu về hoạt động cách mạng của Chủ tịch Hồ Chí Minh tại Pác Bó.*"
          },
          {
            "vi": "*[ẢNH ] Hình ảnh Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ngày 2/9/1945 tại Quảng trường Ba Đình.*",
            "en": "*[ẢNH ] Hình ảnh Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ngày 2/9/1945 tại Quảng trường Ba Đình.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ cuộc kháng chiến đến khát vọng hòa bình",
          "en": "Từ cuộc kháng chiến đến khát vọng hòa bình"
        },
        "body": [
          {
            "vi": "Sau khi nước Việt Nam Dân chủ Cộng hòa ra đời, đất nước tiếp tục bước vào những giai đoạn lịch sử đầy thử thách. Cuộc kháng chiến chống thực dân Pháp, chiến thắng Điện Biên Phủ năm 1954 và những năm tháng đấu tranh vì thống nhất đất nước được tái hiện trong mạch trưng bày của bảo tàng.",
            "en": "Sau khi nước Việt Nam Dân chủ Cộng hòa ra đời, đất nước tiếp tục bước vào những giai đoạn lịch sử đầy thử thách. Cuộc kháng chiến chống thực dân Pháp, chiến thắng Điện Biên Phủ năm 1954 và những năm tháng đấu tranh vì thống nhất đất nước được tái hiện trong mạch trưng bày của bảo tàng."
          },
          {
            "vi": "Không chỉ tập trung vào những sự kiện quân sự và chính trị, các tư liệu còn cho thấy vai trò của Chủ tịch Hồ Chí Minh trong việc tập hợp sức mạnh đại đoàn kết toàn dân tộc, xây dựng hậu phương và tranh thủ sự ủng hộ của bạn bè quốc tế.",
            "en": "Không chỉ tập trung vào những sự kiện quân sự và chính trị, các tư liệu còn cho thấy vai trò của Chủ tịch Hồ Chí Minh trong việc tập hợp sức mạnh đại đoàn kết toàn dân tộc, xây dựng hậu phương và tranh thủ sự ủng hộ của bạn bè quốc tế."
          },
          {
            "vi": "Qua từng hình ảnh, người xem có thể cảm nhận được khát vọng hòa bình, độc lập và thống nhất luôn hiện diện trong tư tưởng cũng như hoạt động của Người. Những câu chuyện lịch sử được đặt trong bối cảnh rộng lớn hơn, giúp khách tham quan hiểu rằng hành trình cách mạng Việt Nam luôn gắn bó với những chuyển biến quan trọng của thế giới trong thế kỷ XX.",
            "en": "Qua từng hình ảnh, người xem có thể cảm nhận được khát vọng hòa bình, độc lập và thống nhất luôn hiện diện trong tư tưởng cũng như hoạt động của Người. Những câu chuyện lịch sử được đặt trong bối cảnh rộng lớn hơn, giúp khách tham quan hiểu rằng hành trình cách mạng Việt Nam luôn gắn bó với những chuyển biến quan trọng của thế giới trong thế kỷ XX."
          },
          {
            "vi": "*[ẢNH ] Tư liệu về chiến thắng Điện Biên Phủ và cuộc đấu tranh thống nhất đất nước.*",
            "en": "*[ẢNH ] Tư liệu về chiến thắng Điện Biên Phủ và cuộc đấu tranh thống nhất đất nước.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Những điều giản dị làm nên một con người vĩ đại",
          "en": "Những điều giản dị làm nên một con người vĩ đại"
        },
        "body": [
          {
            "vi": "Bên cạnh những dấu mốc lớn của lịch sử, điều khiến nhiều người xúc động khi tham quan Bảo tàng Hồ Chí Minh chính là những câu chuyện về cuộc sống đời thường của Bác.",
            "en": "Bên cạnh những dấu mốc lớn của lịch sử, điều khiến nhiều người xúc động khi tham quan Bảo tàng Hồ Chí Minh chính là những câu chuyện về cuộc sống đời thường của Bác."
          },
          {
            "vi": "Đó có thể là hình ảnh những vật dụng quen thuộc, những tư liệu về nếp sinh hoạt giản dị hay những câu chuyện thể hiện tình cảm của Người dành cho đồng bào, chiến sĩ và thiếu nhi. Khi được đặt trong không gian trưng bày trang trọng, những điều tưởng chừng nhỏ bé ấy lại giúp người xem hiểu thêm về phong cách sống, tinh thần trách nhiệm và tình yêu thương con người của Chủ tịch Hồ Chí Minh.",
            "en": "Đó có thể là hình ảnh những vật dụng quen thuộc, những tư liệu về nếp sinh hoạt giản dị hay những câu chuyện thể hiện tình cảm của Người dành cho đồng bào, chiến sĩ và thiếu nhi. Khi được đặt trong không gian trưng bày trang trọng, những điều tưởng chừng nhỏ bé ấy lại giúp người xem hiểu thêm về phong cách sống, tinh thần trách nhiệm và tình yêu thương con người của Chủ tịch Hồ Chí Minh."
          },
          {
            "vi": "Lịch sử đôi khi không chỉ được ghi nhớ qua những quyết định lớn lao hay những sự kiện trọng đại. Nó còn hiện diện trong từng thói quen, từng hành động và cách một con người đối xử với những người xung quanh. Chính những chi tiết đời thường ấy góp phần làm cho hình ảnh Bác trở nên gần gũi hơn với các thế hệ hôm nay.",
            "en": "Lịch sử đôi khi không chỉ được ghi nhớ qua những quyết định lớn lao hay những sự kiện trọng đại. Nó còn hiện diện trong từng thói quen, từng hành động và cách một con người đối xử với những người xung quanh. Chính những chi tiết đời thường ấy góp phần làm cho hình ảnh Bác trở nên gần gũi hơn với các thế hệ hôm nay."
          },
          {
            "vi": "*[ẢNH ] Những hình ảnh, hiện vật và tư liệu về cuộc sống giản dị của Chủ tịch Hồ Chí Minh.*",
            "en": "*[ẢNH ] Những hình ảnh, hiện vật và tư liệu về cuộc sống giản dị của Chủ tịch Hồ Chí Minh.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi lịch sử trở thành bài học cho hôm nay",
          "en": "Khi lịch sử trở thành bài học cho hôm nay"
        },
        "body": [
          {
            "vi": "Rời khỏi các gian trưng bày, điều còn đọng lại không chỉ là những kiến thức về một giai đoạn lịch sử, mà còn là sự suy ngẫm về giá trị của độc lập, tinh thần yêu nước và trách nhiệm của mỗi thế hệ đối với tương lai đất nước.",
            "en": "Rời khỏi các gian trưng bày, điều còn đọng lại không chỉ là những kiến thức về một giai đoạn lịch sử, mà còn là sự suy ngẫm về giá trị của độc lập, tinh thần yêu nước và trách nhiệm của mỗi thế hệ đối với tương lai đất nước."
          },
          {
            "vi": "Đối với người trẻ, chuyến tham quan Bảo tàng Hồ Chí Minh là cơ hội để tiếp cận lịch sử bằng một cách trực quan hơn. Thay vì chỉ đọc những sự kiện trong sách giáo khoa, mỗi người có thể trực tiếp quan sát hình ảnh, tài liệu và hiện vật, từ đó hiểu sâu hơn về những con người đã góp phần làm nên lịch sử dân tộc.",
            "en": "Đối với người trẻ, chuyến tham quan Bảo tàng Hồ Chí Minh là cơ hội để tiếp cận lịch sử bằng một cách trực quan hơn. Thay vì chỉ đọc những sự kiện trong sách giáo khoa, mỗi người có thể trực tiếp quan sát hình ảnh, tài liệu và hiện vật, từ đó hiểu sâu hơn về những con người đã góp phần làm nên lịch sử dân tộc."
          },
          {
            "vi": "Có lẽ giá trị lớn nhất của chuyến đi không nằm ở việc ghi nhớ được bao nhiêu mốc thời gian, mà ở cảm nhận về một hành trình đã đi qua, về những hy sinh để đất nước có được hòa bình hôm nay. Bởi lịch sử chỉ thực sự có ý nghĩa khi những câu chuyện của quá khứ tiếp tục được thế hệ hiện tại tìm hiểu, trân trọng và gìn giữ.",
            "en": "Có lẽ giá trị lớn nhất của chuyến đi không nằm ở việc ghi nhớ được bao nhiêu mốc thời gian, mà ở cảm nhận về một hành trình đã đi qua, về những hy sinh để đất nước có được hòa bình hôm nay. Bởi lịch sử chỉ thực sự có ý nghĩa khi những câu chuyện của quá khứ tiếp tục được thế hệ hiện tại tìm hiểu, trân trọng và gìn giữ."
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Giá vé: Nên liên hệ trực tiếp bảo tàng để xác nhận mức vé và đối tượng áp dụng trước chuyến đi.",
        "en": "Giá vé: Nên liên hệ trực tiếp bảo tàng để xác nhận mức vé và đối tượng áp dụng trước chuyến đi."
      },
      {
        "vi": "Thời lượng gợi ý: Khoảng 1,5–2 giờ, tùy tốc độ tham quan và thời gian tìm hiểu từng khu trưng bày.",
        "en": "Thời lượng gợi ý: Khoảng 1,5–2 giờ, tùy tốc độ tham quan và thời gian tìm hiểu từng khu trưng bày."
      },
      {
        "vi": "Gợi ý kết hợp: Có thể kết hợp tham quan Lăng Chủ tịch Hồ Chí Minh, Khu di tích Phủ Chủ tịch và Chùa Một Cột trong cùng hành trình.",
        "en": "Gợi ý kết hợp: Có thể kết hợp tham quan Lăng Chủ tịch Hồ Chí Minh, Khu di tích Phủ Chủ tịch và Chùa Một Cột trong cùng hành trình."
      },
      {
        "vi": "Một đôi giày thoải mái, một chút thời gian dành cho việc đọc tư liệu và thái độ tham quan trang nghiêm sẽ giúp chuyến đi trở nên trọn vẹn hơn. Trước khi khởi hành, hãy kiểm tra thông báo mới nhất của bảo tàng để cập nhật lịch hoạt động và thông tin vé.",
        "en": "Một đôi giày thoải mái, một chút thời gian dành cho việc đọc tư liệu và thái độ tham quan trang nghiêm sẽ giúp chuyến đi trở nên trọn vẹn hơn. Trước khi khởi hành, hãy kiểm tra thông báo mới nhất của bảo tàng để cập nhật lịch hoạt động và thông tin vé."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Ba Đình",
      "Lịch sử",
      "Văn hoá Hà Nội"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924692003,
    "views": 76400,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20H%E1%BB%93%20Ch%C3%AD%20Minh%2019%20Ng%E1%BB%8Dc%20H%C3%A0%20Ba%20%C4%90%C3%ACnh%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "bao-tang-my-thuat-viet-nam",
    "slug": "bao-tang-my-thuat-viet-nam",
    "title": {
      "vi": "Bảo tàng Mỹ thuật Việt Nam – Nơi lưu giữ vẻ đẹp và tâm hồn nghệ thuật Việt",
      "en": "Vietnam National Fine Arts Museum – Preserving the Soul of Vietnamese Art"
    },
    "excerpt": {
      "vi": "Giữa nhịp sống sôi động của thủ đô, có một không gian nơi thời gian dường như chậm lại, nhường chỗ cho những câu chuyện được kể bằng màu sắc, đường nét và hình khối. Bảo tàng Mỹ thuật Việt Nam không chỉ là nơi lưu giữ những tác phẩm hội họa, điêu khắc có giá t",
      "en": "Giữa nhịp sống sôi động của thủ đô, có một không gian nơi thời gian dường như chậm lại, nhường chỗ cho những câu chuyện được kể bằng màu sắc, đường nét và hình khối. Bảo tàng Mỹ thuật Việt Nam không chỉ là nơi lưu giữ những tác phẩm hội họa, điêu khắc có giá t"
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Người lớn 40.000đ; HS-SV 20.000đ; trẻ 6–16 tuổi 10.000đ; dưới 6 tuổi miễn phí",
      "en": "Adults 40,000 VND; Students 20,000 VND; Ages 6–16: 10,000 VND; Under 6: Free"
    },
    "district": "Ba Đình",
    "address": "Số 66 Nguyễn Thái Học, phường Ba Đình, Hà Nội",
    "openingHours": {
      "vi": "08:30–17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:30 AM – 5:00 PM, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Địa chỉ: Số 66 Nguyễn Thái Học, phường Ba Đình, Hà Nội. Giờ mở cửa: 08:30–17:00, từ thứ Ba đến Chủ nhật. Bảo tàng đóng cửa vào thứ Hai. Giá vé tham khảo: Người lớn: 40.000 đồng/người. Học sinh, sinh viên: 20.000 đồng/người. Trẻ em từ 6 đến 16 tuổi: 10.000 đồng/người. Trẻ em dưới 6 tuổi và một số đối tượng đặc biệt: Miễ",
      "en": "Open to visitors year-round. Please verify opening days before visiting."
    },
    "heroImage": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      {
        "src": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80",
        "caption": "Bảo tàng Mỹ thuật Việt Nam – Nơi lưu giữ vẻ đẹp và tâm hồn nghệ thuật Việt"
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Giới thiệu"
        },
        "body": [
          {
            "vi": "*Giữa nhịp sống sôi động của thủ đô, có một không gian nơi thời gian dường như chậm lại, nhường chỗ cho những câu chuyện được kể bằng màu sắc, đường nét và hình khối. Bảo tàng Mỹ thuật Việt Nam không chỉ là nơi lưu giữ những tác phẩm hội họa, điêu khắc có giá trị, mà còn là hành trình khám phá tâm hồn, bản sắc và sức sáng tạo của con người Việt Nam qua nhiều thế hệ. Mỗi bức tranh, mỗi pho tượng hay món đồ gốm đều mang trong mình một câu chuyện riêng, góp phần phác họa bức tranh toàn cảnh về lịch sử và văn hóa dân tộc.*",
            "en": "*Giữa nhịp sống sôi động của thủ đô, có một không gian nơi thời gian dường như chậm lại, nhường chỗ cho những câu chuyện được kể bằng màu sắc, đường nét và hình khối. Bảo tàng Mỹ thuật Việt Nam không chỉ là nơi lưu giữ những tác phẩm hội họa, điêu khắc có giá trị, mà còn là hành trình khám phá tâm hồn, bản sắc và sức sáng tạo của con người Việt Nam qua nhiều thế hệ. Mỗi bức tranh, mỗi pho tượng hay món đồ gốm đều mang trong mình một câu chuyện riêng, góp phần phác họa bức tranh toàn cảnh về lịch sử và văn hóa dân tộc.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Ngôi nhà mang dấu ấn kiến trúc Á – Âu",
          "en": "Ngôi nhà mang dấu ấn kiến trúc Á – Âu"
        },
        "body": [
          {
            "vi": "Tọa lạc tại số 66 Nguyễn Thái Học, quận Ba Đình, Hà Nội, Bảo tàng Mỹ thuật Việt Nam là một trong những địa chỉ văn hóa quan trọng của thủ đô. Ít ai biết rằng, trước khi trở thành không gian lưu giữ nghệ thuật, tòa nhà này vốn được người Pháp xây dựng vào những năm 1930, với mục đích làm nơi dành cho con gái các quan chức Pháp từ khắp Đông Dương đến Hà Nội học tập và lưu trú.",
            "en": "Tọa lạc tại số 66 Nguyễn Thái Học, quận Ba Đình, Hà Nội, Bảo tàng Mỹ thuật Việt Nam là một trong những địa chỉ văn hóa quan trọng của thủ đô. Ít ai biết rằng, trước khi trở thành không gian lưu giữ nghệ thuật, tòa nhà này vốn được người Pháp xây dựng vào những năm 1930, với mục đích làm nơi dành cho con gái các quan chức Pháp từ khắp Đông Dương đến Hà Nội học tập và lưu trú."
          },
          {
            "vi": "Năm 1962, công trình được giao cho Bộ Văn hóa cải tạo, chuyển đổi công năng thành nơi trưng bày các tác phẩm mỹ thuật Việt Nam. Trong quá trình cải tạo, những chi tiết kiến trúc phương Tây được kết hợp với các yếu tố trang trí truyền thống của đình làng Việt Nam, tạo nên diện mạo vừa cổ điển, vừa mang đậm bản sắc dân tộc.",
            "en": "Năm 1962, công trình được giao cho Bộ Văn hóa cải tạo, chuyển đổi công năng thành nơi trưng bày các tác phẩm mỹ thuật Việt Nam. Trong quá trình cải tạo, những chi tiết kiến trúc phương Tây được kết hợp với các yếu tố trang trí truyền thống của đình làng Việt Nam, tạo nên diện mạo vừa cổ điển, vừa mang đậm bản sắc dân tộc."
          },
          {
            "vi": "Ngày 24/6/1966, Bảo tàng Mỹ thuật Việt Nam chính thức được thành lập. Trải qua nhiều lần mở rộng và hoàn thiện hệ thống trưng bày, nơi đây ngày càng khẳng định vai trò trong việc bảo tồn, giới thiệu và phát huy những giá trị đặc sắc của nền mỹ thuật nước nhà.",
            "en": "Ngày 24/6/1966, Bảo tàng Mỹ thuật Việt Nam chính thức được thành lập. Trải qua nhiều lần mở rộng và hoàn thiện hệ thống trưng bày, nơi đây ngày càng khẳng định vai trò trong việc bảo tồn, giới thiệu và phát huy những giá trị đặc sắc của nền mỹ thuật nước nhà."
          },
          {
            "vi": "Ngay từ khi bước vào khuôn viên, du khách đã có thể cảm nhận được sự giao thoa giữa kiến trúc phương Tây và nét đẹp truyền thống Việt Nam. Những ô cửa, hành lang, cầu thang và khoảng sân mang đến cảm giác hoài cổ, tạo nên một không gian nghệ thuật yên bình giữa lòng Hà Nội.",
            "en": "Ngay từ khi bước vào khuôn viên, du khách đã có thể cảm nhận được sự giao thoa giữa kiến trúc phương Tây và nét đẹp truyền thống Việt Nam. Những ô cửa, hành lang, cầu thang và khoảng sân mang đến cảm giác hoài cổ, tạo nên một không gian nghệ thuật yên bình giữa lòng Hà Nội."
          },
          {
            "vi": "*[ẢNH] Toàn cảnh mặt tiền Bảo tàng Mỹ thuật Việt Nam với kiến trúc cổ điển mang dấu ấn Á – Âu.*",
            "en": "*[ẢNH] Toàn cảnh mặt tiền Bảo tàng Mỹ thuật Việt Nam với kiến trúc cổ điển mang dấu ấn Á – Âu.*"
          },
          {
            "vi": "*[ẢNH] Những hành lang, cầu thang và chi tiết trang trí kiến trúc bên trong bảo tàng.*",
            "en": "*[ẢNH] Những hành lang, cầu thang và chi tiết trang trí kiến trúc bên trong bảo tàng.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Dòng chảy mỹ thuật Việt Nam qua những thời kỳ lịch sử",
          "en": "Dòng chảy mỹ thuật Việt Nam qua những thời kỳ lịch sử"
        },
        "body": [
          {
            "vi": "Điểm đặc biệt của Bảo tàng Mỹ thuật Việt Nam nằm ở hệ thống trưng bày được tổ chức theo tiến trình phát triển của lịch sử mỹ thuật dân tộc. Từ những dấu tích nghệ thuật thời tiền sử đến các tác phẩm hội họa, điêu khắc hiện đại, mỗi không gian đều mở ra một giai đoạn phát triển riêng của đời sống văn hóa Việt Nam.",
            "en": "Điểm đặc biệt của Bảo tàng Mỹ thuật Việt Nam nằm ở hệ thống trưng bày được tổ chức theo tiến trình phát triển của lịch sử mỹ thuật dân tộc. Từ những dấu tích nghệ thuật thời tiền sử đến các tác phẩm hội họa, điêu khắc hiện đại, mỗi không gian đều mở ra một giai đoạn phát triển riêng của đời sống văn hóa Việt Nam."
          },
          {
            "vi": "Tại đây, du khách có cơ hội tìm hiểu những hình thức nghệ thuật tạo hình sơ khai, được thể hiện qua hoa văn trên đồ gốm, công cụ lao động và các hiện vật thuộc những nền văn hóa cổ. Những đường nét tưởng chừng đơn giản nhưng lại phản ánh khả năng quan sát, tư duy thẩm mỹ và óc sáng tạo của con người từ hàng nghìn năm trước.",
            "en": "Tại đây, du khách có cơ hội tìm hiểu những hình thức nghệ thuật tạo hình sơ khai, được thể hiện qua hoa văn trên đồ gốm, công cụ lao động và các hiện vật thuộc những nền văn hóa cổ. Những đường nét tưởng chừng đơn giản nhưng lại phản ánh khả năng quan sát, tư duy thẩm mỹ và óc sáng tạo của con người từ hàng nghìn năm trước."
          },
          {
            "vi": "Tiếp nối dòng chảy ấy là mỹ thuật thời Lý – Trần, Lê, Mạc, Tây Sơn và Nguyễn. Đây là giai đoạn nghệ thuật Việt Nam phát triển mạnh mẽ trong mối quan hệ với kiến trúc tôn giáo, tín ngưỡng và đời sống cung đình. Những tác phẩm điêu khắc, tượng thờ, phù điêu và đồ gốm cho thấy sự tinh tế trong kỹ thuật chế tác cũng như quan niệm thẩm mỹ của từng thời kỳ.",
            "en": "Tiếp nối dòng chảy ấy là mỹ thuật thời Lý – Trần, Lê, Mạc, Tây Sơn và Nguyễn. Đây là giai đoạn nghệ thuật Việt Nam phát triển mạnh mẽ trong mối quan hệ với kiến trúc tôn giáo, tín ngưỡng và đời sống cung đình. Những tác phẩm điêu khắc, tượng thờ, phù điêu và đồ gốm cho thấy sự tinh tế trong kỹ thuật chế tác cũng như quan niệm thẩm mỹ của từng thời kỳ."
          },
          {
            "vi": "Qua từng hiện vật, người xem không chỉ được chiêm ngưỡng vẻ đẹp của nghệ thuật tạo hình mà còn hiểu thêm về đời sống tinh thần, phong tục và những giá trị văn hóa đã được hình thành, gìn giữ qua nhiều thế hệ.",
            "en": "Qua từng hiện vật, người xem không chỉ được chiêm ngưỡng vẻ đẹp của nghệ thuật tạo hình mà còn hiểu thêm về đời sống tinh thần, phong tục và những giá trị văn hóa đã được hình thành, gìn giữ qua nhiều thế hệ."
          },
          {
            "vi": "*[ẢNH] Các hiện vật mỹ thuật thời tiền sử và sơ sử.*",
            "en": "*[ẢNH] Các hiện vật mỹ thuật thời tiền sử và sơ sử.*"
          },
          {
            "vi": "*[ẢNH] Tượng điêu khắc, phù điêu và hiện vật mỹ thuật thời Lý – Trần.*",
            "en": "*[ẢNH] Tượng điêu khắc, phù điêu và hiện vật mỹ thuật thời Lý – Trần.*"
          },
          {
            "vi": "*[ẢNH] Những tác phẩm gốm nghệ thuật Việt Nam qua các thời kỳ.*",
            "en": "*[ẢNH] Những tác phẩm gốm nghệ thuật Việt Nam qua các thời kỳ.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Những bức tranh kể chuyện về đất nước và con người",
          "en": "Những bức tranh kể chuyện về đất nước và con người"
        },
        "body": [
          {
            "vi": "Một trong những điểm thu hút nhất tại bảo tàng là các bộ sưu tập hội họa Việt Nam hiện đại. Mỗi tác phẩm không đơn thuần là sự kết hợp giữa màu sắc và đường nét, mà còn phản ánh những biến chuyển của xã hội, lịch sử và đời sống con người qua từng giai đoạn.",
            "en": "Một trong những điểm thu hút nhất tại bảo tàng là các bộ sưu tập hội họa Việt Nam hiện đại. Mỗi tác phẩm không đơn thuần là sự kết hợp giữa màu sắc và đường nét, mà còn phản ánh những biến chuyển của xã hội, lịch sử và đời sống con người qua từng giai đoạn."
          },
          {
            "vi": "Đặc biệt, các tác phẩm gắn với Trường Cao đẳng Mỹ thuật Đông Dương giai đoạn 1925–1945 mang đến dấu ấn rõ nét về sự chuyển mình của nền hội họa Việt Nam. Đây là thời kỳ nghệ thuật truyền thống có sự tiếp xúc với kỹ thuật và tư duy tạo hình phương Tây, từ đó hình thành những phong cách sáng tác mới nhưng vẫn giữ được bản sắc riêng.",
            "en": "Đặc biệt, các tác phẩm gắn với Trường Cao đẳng Mỹ thuật Đông Dương giai đoạn 1925–1945 mang đến dấu ấn rõ nét về sự chuyển mình của nền hội họa Việt Nam. Đây là thời kỳ nghệ thuật truyền thống có sự tiếp xúc với kỹ thuật và tư duy tạo hình phương Tây, từ đó hình thành những phong cách sáng tác mới nhưng vẫn giữ được bản sắc riêng."
          },
          {
            "vi": "Những tên tuổi tiêu biểu như Nguyễn Gia Trí, Tô Ngọc Vân, Trần Văn Cẩn, Nguyễn Phan Chánh đã góp phần tạo nên diện mạo đặc sắc cho mỹ thuật Việt Nam thế kỷ XX. Qua các tác phẩm, người xem có thể bắt gặp vẻ đẹp của con người, phong cảnh, sinh hoạt đời thường và những giá trị văn hóa thân thuộc.",
            "en": "Những tên tuổi tiêu biểu như Nguyễn Gia Trí, Tô Ngọc Vân, Trần Văn Cẩn, Nguyễn Phan Chánh đã góp phần tạo nên diện mạo đặc sắc cho mỹ thuật Việt Nam thế kỷ XX. Qua các tác phẩm, người xem có thể bắt gặp vẻ đẹp của con người, phong cảnh, sinh hoạt đời thường và những giá trị văn hóa thân thuộc."
          },
          {
            "vi": "Mỗi chất liệu lại mang đến một cảm nhận khác nhau. Tranh sơn mài gây ấn tượng bởi chiều sâu màu sắc và kỹ thuật chế tác công phu; tranh lụa tạo cảm giác mềm mại, nhẹ nhàng; trong khi tranh sơn dầu lại thể hiện khả năng biểu đạt phong phú về ánh sáng, không gian và cảm xúc.",
            "en": "Mỗi chất liệu lại mang đến một cảm nhận khác nhau. Tranh sơn mài gây ấn tượng bởi chiều sâu màu sắc và kỹ thuật chế tác công phu; tranh lụa tạo cảm giác mềm mại, nhẹ nhàng; trong khi tranh sơn dầu lại thể hiện khả năng biểu đạt phong phú về ánh sáng, không gian và cảm xúc."
          },
          {
            "vi": "Đứng trước những tác phẩm ấy, du khách có thể nhận ra rằng nghệ thuật không chỉ phản ánh những gì con người nhìn thấy, mà còn lưu giữ cách con người cảm nhận và ghi nhớ thế giới xung quanh.",
            "en": "Đứng trước những tác phẩm ấy, du khách có thể nhận ra rằng nghệ thuật không chỉ phản ánh những gì con người nhìn thấy, mà còn lưu giữ cách con người cảm nhận và ghi nhớ thế giới xung quanh."
          },
          {
            "vi": "*[ẢNH] Không gian trưng bày tranh sơn mài và tranh lụa tại bảo tàng.*",
            "en": "*[ẢNH] Không gian trưng bày tranh sơn mài và tranh lụa tại bảo tàng.*"
          },
          {
            "vi": "*[ẢNH] Các tác phẩm tiêu biểu của họa sĩ Nguyễn Gia Trí, Tô Ngọc Vân, Nguyễn Phan Chánh.*",
            "en": "*[ẢNH] Các tác phẩm tiêu biểu của họa sĩ Nguyễn Gia Trí, Tô Ngọc Vân, Nguyễn Phan Chánh.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Nghệ thuật trong những năm tháng chiến tranh",
          "en": "Nghệ thuật trong những năm tháng chiến tranh"
        },
        "body": [
          {
            "vi": "Không gian trưng bày về mỹ thuật thời kỳ kháng chiến mang đến một sắc thái hoàn toàn khác. Nếu những tác phẩm trước đó thường tập trung vào vẻ đẹp của thiên nhiên, con người và đời sống văn hóa, thì nghệ thuật trong giai đoạn chiến tranh lại mang đậm tinh thần thời đại, phản ánh ý chí đấu tranh và khát vọng độc lập của dân tộc.",
            "en": "Không gian trưng bày về mỹ thuật thời kỳ kháng chiến mang đến một sắc thái hoàn toàn khác. Nếu những tác phẩm trước đó thường tập trung vào vẻ đẹp của thiên nhiên, con người và đời sống văn hóa, thì nghệ thuật trong giai đoạn chiến tranh lại mang đậm tinh thần thời đại, phản ánh ý chí đấu tranh và khát vọng độc lập của dân tộc."
          },
          {
            "vi": "Những bức ký họa, tranh cổ động và tác phẩm hội họa được sáng tác trong hoàn cảnh đất nước có chiến tranh đã trở thành những tư liệu nghệ thuật quý giá. Qua từng nét vẽ, hình ảnh người chiến sĩ, người mẹ, người dân lao động hay những đoàn quân ra trận hiện lên một cách chân thực và đầy cảm xúc.",
            "en": "Những bức ký họa, tranh cổ động và tác phẩm hội họa được sáng tác trong hoàn cảnh đất nước có chiến tranh đã trở thành những tư liệu nghệ thuật quý giá. Qua từng nét vẽ, hình ảnh người chiến sĩ, người mẹ, người dân lao động hay những đoàn quân ra trận hiện lên một cách chân thực và đầy cảm xúc."
          },
          {
            "vi": "Điều đặc biệt là nhiều tác phẩm được sáng tác ngay trong hoàn cảnh gian khó, khi các họa sĩ vừa tham gia hoạt động nghệ thuật, vừa trực tiếp chứng kiến và ghi lại những sự kiện của đất nước. Chính vì vậy, mỗi tác phẩm không chỉ có giá trị thẩm mỹ mà còn mang ý nghĩa lịch sử sâu sắc.",
            "en": "Điều đặc biệt là nhiều tác phẩm được sáng tác ngay trong hoàn cảnh gian khó, khi các họa sĩ vừa tham gia hoạt động nghệ thuật, vừa trực tiếp chứng kiến và ghi lại những sự kiện của đất nước. Chính vì vậy, mỗi tác phẩm không chỉ có giá trị thẩm mỹ mà còn mang ý nghĩa lịch sử sâu sắc."
          },
          {
            "vi": "Những hình ảnh ấy giúp thế hệ hôm nay hiểu hơn về một thời kỳ đầy gian khổ, đồng thời cảm nhận được sức mạnh của nghệ thuật trong việc lưu giữ ký ức dân tộc và truyền tải tinh thần yêu nước.",
            "en": "Những hình ảnh ấy giúp thế hệ hôm nay hiểu hơn về một thời kỳ đầy gian khổ, đồng thời cảm nhận được sức mạnh của nghệ thuật trong việc lưu giữ ký ức dân tộc và truyền tải tinh thần yêu nước."
          },
          {
            "vi": "*[ẢNH ] Các tác phẩm ký họa kháng chiến và tranh cổ động.*",
            "en": "*[ẢNH ] Các tác phẩm ký họa kháng chiến và tranh cổ động.*"
          },
          {
            "vi": "*[ẢNH] Những bức tranh phản ánh hình ảnh người chiến sĩ và cuộc sống nhân dân trong chiến tranh.*",
            "en": "*[ẢNH] Những bức tranh phản ánh hình ảnh người chiến sĩ và cuộc sống nhân dân trong chiến tranh.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Vẻ đẹp dân gian trong đời sống văn hóa Việt",
          "en": "Vẻ đẹp dân gian trong đời sống văn hóa Việt"
        },
        "body": [
          {
            "vi": "Bên cạnh hội họa và điêu khắc hàn lâm, Bảo tàng Mỹ thuật Việt Nam còn dành không gian giới thiệu những giá trị mỹ thuật dân gian – một phần không thể thiếu trong đời sống văn hóa truyền thống.",
            "en": "Bên cạnh hội họa và điêu khắc hàn lâm, Bảo tàng Mỹ thuật Việt Nam còn dành không gian giới thiệu những giá trị mỹ thuật dân gian – một phần không thể thiếu trong đời sống văn hóa truyền thống."
          },
          {
            "vi": "Những dòng tranh dân gian như Đông Hồ, Hàng Trống hay tranh thờ miền núi không chỉ gây ấn tượng bởi màu sắc và bố cục mà còn chứa đựng những quan niệm về cuộc sống, tín ngưỡng và ước vọng của người Việt.",
            "en": "Những dòng tranh dân gian như Đông Hồ, Hàng Trống hay tranh thờ miền núi không chỉ gây ấn tượng bởi màu sắc và bố cục mà còn chứa đựng những quan niệm về cuộc sống, tín ngưỡng và ước vọng của người Việt."
          },
          {
            "vi": "Nếu tranh Đông Hồ thường gắn với sinh hoạt đời thường, phong tục và những lời chúc tốt đẹp, thì tranh Hàng Trống lại nổi bật bởi kỹ thuật kết hợp giữa in nét và tô màu thủ công. Trong khi đó, tranh thờ của các cộng đồng dân tộc miền núi mang đậm yếu tố tâm linh, thể hiện mối liên hệ giữa con người với thế giới tín ngưỡng truyền thống.",
            "en": "Nếu tranh Đông Hồ thường gắn với sinh hoạt đời thường, phong tục và những lời chúc tốt đẹp, thì tranh Hàng Trống lại nổi bật bởi kỹ thuật kết hợp giữa in nét và tô màu thủ công. Trong khi đó, tranh thờ của các cộng đồng dân tộc miền núi mang đậm yếu tố tâm linh, thể hiện mối liên hệ giữa con người với thế giới tín ngưỡng truyền thống."
          },
          {
            "vi": "Ngoài ra, bộ sưu tập gốm nghệ thuật Việt Nam cũng là một điểm nhấn đáng chú ý. Từ những sản phẩm gốm thời Lý – Trần đến các tác phẩm gốm hiện đại, mỗi hiện vật đều cho thấy sự khéo léo trong kỹ thuật tạo hình, trang trí và khả năng sáng tạo không ngừng của các nghệ nhân.",
            "en": "Ngoài ra, bộ sưu tập gốm nghệ thuật Việt Nam cũng là một điểm nhấn đáng chú ý. Từ những sản phẩm gốm thời Lý – Trần đến các tác phẩm gốm hiện đại, mỗi hiện vật đều cho thấy sự khéo léo trong kỹ thuật tạo hình, trang trí và khả năng sáng tạo không ngừng của các nghệ nhân."
          },
          {
            "vi": "Qua những bộ sưu tập này, du khách có thể cảm nhận rõ hơn rằng mỹ thuật không chỉ tồn tại trong những phòng triển lãm hay tác phẩm của các họa sĩ nổi tiếng, mà còn hiện diện trong từng vật dụng, phong tục và sinh hoạt thường ngày của cộng đồng.",
            "en": "Qua những bộ sưu tập này, du khách có thể cảm nhận rõ hơn rằng mỹ thuật không chỉ tồn tại trong những phòng triển lãm hay tác phẩm của các họa sĩ nổi tiếng, mà còn hiện diện trong từng vật dụng, phong tục và sinh hoạt thường ngày của cộng đồng."
          },
          {
            "vi": "*[ẢNH ] Bộ sưu tập tranh dân gian Đông Hồ, Hàng Trống và tranh thờ miền núi.*",
            "en": "*[ẢNH ] Bộ sưu tập tranh dân gian Đông Hồ, Hàng Trống và tranh thờ miền núi.*"
          },
          {
            "vi": "*[ẢNH] Các sản phẩm gốm nghệ thuật Việt Nam qua nhiều thời kỳ.*",
            "en": "*[ẢNH] Các sản phẩm gốm nghệ thuật Việt Nam qua nhiều thời kỳ.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi nghệ thuật trở thành cầu nối giữa các thế hệ",
          "en": "Khi nghệ thuật trở thành cầu nối giữa các thế hệ"
        },
        "body": [
          {
            "vi": "Rời khỏi những gian trưng bày, điều đọng lại sau chuyến tham quan không chỉ là những hình ảnh đẹp hay những tác phẩm nghệ thuật ấn tượng, mà còn là sự hiểu biết sâu sắc hơn về hành trình phát triển của văn hóa dân tộc.",
            "en": "Rời khỏi những gian trưng bày, điều đọng lại sau chuyến tham quan không chỉ là những hình ảnh đẹp hay những tác phẩm nghệ thuật ấn tượng, mà còn là sự hiểu biết sâu sắc hơn về hành trình phát triển của văn hóa dân tộc."
          },
          {
            "vi": "Đối với người trẻ, Bảo tàng Mỹ thuật Việt Nam là một không gian học hỏi đặc biệt. Thay vì chỉ tiếp cận nghệ thuật qua sách vở hay những hình ảnh trên màn hình, mỗi người có thể trực tiếp quan sát chất liệu, kỹ thuật và cách thể hiện của các tác phẩm. Qua đó, việc tìm hiểu lịch sử mỹ thuật trở nên gần gũi và sinh động hơn.",
            "en": "Đối với người trẻ, Bảo tàng Mỹ thuật Việt Nam là một không gian học hỏi đặc biệt. Thay vì chỉ tiếp cận nghệ thuật qua sách vở hay những hình ảnh trên màn hình, mỗi người có thể trực tiếp quan sát chất liệu, kỹ thuật và cách thể hiện của các tác phẩm. Qua đó, việc tìm hiểu lịch sử mỹ thuật trở nên gần gũi và sinh động hơn."
          },
          {
            "vi": "Bảo tàng cũng cho thấy sự kết nối giữa quá khứ và hiện tại. Những giá trị nghệ thuật được hình thành từ hàng trăm, hàng nghìn năm trước vẫn tiếp tục truyền cảm hứng cho các thế hệ nghệ sĩ hôm nay. Dù chất liệu, phong cách và cách thể hiện có thay đổi, bản sắc văn hóa Việt Nam vẫn luôn là nguồn cảm hứng quan trọng trong sáng tạo nghệ thuật.",
            "en": "Bảo tàng cũng cho thấy sự kết nối giữa quá khứ và hiện tại. Những giá trị nghệ thuật được hình thành từ hàng trăm, hàng nghìn năm trước vẫn tiếp tục truyền cảm hứng cho các thế hệ nghệ sĩ hôm nay. Dù chất liệu, phong cách và cách thể hiện có thay đổi, bản sắc văn hóa Việt Nam vẫn luôn là nguồn cảm hứng quan trọng trong sáng tạo nghệ thuật."
          },
          {
            "vi": "Có lẽ, điều đáng quý nhất khi đến đây là nhận ra rằng mỗi tác phẩm đều là một phần ký ức của dân tộc. Nghệ thuật không chỉ để ngắm nhìn, mà còn để cảm nhận, suy ngẫm và gìn giữ. Và chính những không gian như Bảo tàng Mỹ thuật Việt Nam đã giúp những giá trị ấy tiếp tục được lan tỏa đến các thế hệ mai sau.",
            "en": "Có lẽ, điều đáng quý nhất khi đến đây là nhận ra rằng mỗi tác phẩm đều là một phần ký ức của dân tộc. Nghệ thuật không chỉ để ngắm nhìn, mà còn để cảm nhận, suy ngẫm và gìn giữ. Và chính những không gian như Bảo tàng Mỹ thuật Việt Nam đã giúp những giá trị ấy tiếp tục được lan tỏa đến các thế hệ mai sau."
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Thời lượng gợi ý: Khoảng 1,5–2 giờ để tham quan các không gian trưng bày và tìm hiểu những bộ sưu tập tiêu biểu.",
        "en": "Thời lượng gợi ý: Khoảng 1,5–2 giờ để tham quan các không gian trưng bày và tìm hiểu những bộ sưu tập tiêu biểu."
      },
      {
        "vi": "Gợi ý kết hợp: Có thể kết hợp tham quan Văn Miếu – Quốc Tử Giám, Hoàng thành Thăng Long và các điểm di tích lịch sử tại khu vực Ba Đình trong cùng một hành trình.",
        "en": "Gợi ý kết hợp: Có thể kết hợp tham quan Văn Miếu – Quốc Tử Giám, Hoàng thành Thăng Long và các điểm di tích lịch sử tại khu vực Ba Đình trong cùng một hành trình."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Ba Đình",
      "Lịch sử",
      "Văn hoá Hà Nội"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924693004,
    "views": 71200,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20M%E1%BB%B9%20thu%E1%BA%ADt%20Vi%E1%BB%87t%20Nam%2066%20Nguy%E1%BB%85n%20Th%C3%A1i%20H%E1%BB%8Dc%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "bao-tang-lich-su-quoc-gia",
    "slug": "bao-tang-lich-su-quoc-gia",
    "title": {
      "vi": "Bảo tàng Lịch sử Quốc gia – Hành trình khám phá nghìn năm lịch sử Việt Nam",
      "en": "Vietnam National Museum of History – A Journey Through a Thousand Years"
    },
    "excerpt": {
      "vi": "Có những câu chuyện không chỉ được kể bằng lời, mà còn được lưu giữ qua từng món đồ, từng dấu tích và những hiện vật đã đi cùng năm tháng. Bảo tàng Lịch sử Quốc gia là nơi đưa du khách ngược dòng thời gian, trở về với những buổi đầu hình thành cộng đồng người ",
      "en": "Có những câu chuyện không chỉ được kể bằng lời, mà còn được lưu giữ qua từng món đồ, từng dấu tích và những hiện vật đã đi cùng năm tháng. Bảo tàng Lịch sử Quốc gia là nơi đưa du khách ngược dòng thời gian, trở về với những buổi đầu hình thành cộng đồng người "
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Kiểm tra giá vé & ưu đãi mới nhất trên website chính thức trước khi tham quan",
      "en": "Check current ticket rates and discounts on the official website"
    },
    "district": "Hoàn Kiếm",
    "address": "Số 1 Tràng Tiền (cải tạo từ 15/12/2025) & 216 Trần Quang Khải, Hoàn Kiếm, Hà Nội",
    "openingHours": {
      "vi": "08:00–12:00 & 13:30–17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.",
      "en": "8:00–12:00 & 13:30–17:00, Tue – Sun. Closed Mondays."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Địa chỉ: Cơ sở 1: Số 1 Tràng Tiền, phường Cửa Nam, Hà Nội. Cơ sở 2: Số 216 Trần Quang Khải, phường Hoàn Kiếm, Hà Nội. Giờ tham quan: Buổi sáng: 08:00–12:00. Buổi chiều: 13:30–17:00. Theo lịch công bố trên website, bảo tàng mở cửa từ thứ Ba đến Chủ nhật, nghỉ thứ Hai. Lưu ý quan trọng: Cơ sở 1 tại số 1 Tràng Tiền tạm th",
      "en": "Open to visitors year-round. Please verify opening days before visiting."
    },
    "heroImage": "https://images.unsplash.com/photo-1565060169194-19fabf63012c?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      {
        "src": "https://images.unsplash.com/photo-1565060169194-19fabf63012c?auto=format&fit=crop&w=1200&q=80",
        "caption": "Bảo tàng Lịch sử Quốc gia – Hành trình khám phá nghìn năm lịch sử Việt Nam"
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Giới thiệu"
        },
        "body": [
          {
            "vi": "*Có những câu chuyện không chỉ được kể bằng lời, mà còn được lưu giữ qua từng món đồ, từng dấu tích và những hiện vật đã đi cùng năm tháng. Bảo tàng Lịch sử Quốc gia là nơi đưa du khách ngược dòng thời gian, trở về với những buổi đầu hình thành cộng đồng người Việt, chứng kiến quá trình dựng nước, giữ nước và hành trình phát triển của dân tộc qua hàng nghìn năm. Mỗi hiện vật nơi đây không đơn thuần là một món đồ cổ, mà còn là chứng nhân của lịch sử, mang theo những câu chuyện về văn hóa, con người và bản lĩnh Việt Nam.*",
            "en": "*Có những câu chuyện không chỉ được kể bằng lời, mà còn được lưu giữ qua từng món đồ, từng dấu tích và những hiện vật đã đi cùng năm tháng. Bảo tàng Lịch sử Quốc gia là nơi đưa du khách ngược dòng thời gian, trở về với những buổi đầu hình thành cộng đồng người Việt, chứng kiến quá trình dựng nước, giữ nước và hành trình phát triển của dân tộc qua hàng nghìn năm. Mỗi hiện vật nơi đây không đơn thuần là một món đồ cổ, mà còn là chứng nhân của lịch sử, mang theo những câu chuyện về văn hóa, con người và bản lĩnh Việt Nam.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Dấu ấn kiến trúc Đông Dương giữa lòng Hà Nội",
          "en": "Dấu ấn kiến trúc Đông Dương giữa lòng Hà Nội"
        },
        "body": [
          {
            "vi": "Tọa lạc tại khu vực trung tâm thủ đô, Bảo tàng Lịch sử Quốc gia là một trong những địa chỉ văn hóa có giá trị đặc biệt đối với việc nghiên cứu và tìm hiểu lịch sử Việt Nam. Bảo tàng được thành lập trên cơ sở sáp nhập Bảo tàng Lịch sử Việt Nam và Bảo tàng Cách mạng Việt Nam vào năm 2011, kế thừa hệ thống hiện vật, tư liệu và những giá trị lịch sử được tích lũy qua nhiều thế hệ.",
            "en": "Tọa lạc tại khu vực trung tâm thủ đô, Bảo tàng Lịch sử Quốc gia là một trong những địa chỉ văn hóa có giá trị đặc biệt đối với việc nghiên cứu và tìm hiểu lịch sử Việt Nam. Bảo tàng được thành lập trên cơ sở sáp nhập Bảo tàng Lịch sử Việt Nam và Bảo tàng Cách mạng Việt Nam vào năm 2011, kế thừa hệ thống hiện vật, tư liệu và những giá trị lịch sử được tích lũy qua nhiều thế hệ."
          },
          {
            "vi": "Một trong những điểm gây ấn tượng với du khách chính là tòa nhà tại số 1 Tràng Tiền. Công trình vốn là Bảo tàng Louis Finot thuộc Trường Viễn Đông Bác cổ Pháp, được xây dựng trong giai đoạn 1926–1932. Đây là một công trình tiêu biểu của phong cách kiến trúc Đông Dương, thể hiện sự kết hợp giữa kiến trúc phương Tây và những yếu tố phù hợp với điều kiện khí hậu, văn hóa bản địa.",
            "en": "Một trong những điểm gây ấn tượng với du khách chính là tòa nhà tại số 1 Tràng Tiền. Công trình vốn là Bảo tàng Louis Finot thuộc Trường Viễn Đông Bác cổ Pháp, được xây dựng trong giai đoạn 1926–1932. Đây là một công trình tiêu biểu của phong cách kiến trúc Đông Dương, thể hiện sự kết hợp giữa kiến trúc phương Tây và những yếu tố phù hợp với điều kiện khí hậu, văn hóa bản địa."
          },
          {
            "vi": "Những mái ngói chồng diêm, hành lang rộng, cửa sổ thông thoáng và các chi tiết kiến trúc mang hơi hướng truyền thống Việt Nam tạo nên diện mạo đặc trưng cho công trình. Không chỉ là nơi trưng bày hiện vật, tòa nhà còn tự thân mang giá trị lịch sử và kiến trúc, trở thành một phần di sản văn hóa của thủ đô.",
            "en": "Những mái ngói chồng diêm, hành lang rộng, cửa sổ thông thoáng và các chi tiết kiến trúc mang hơi hướng truyền thống Việt Nam tạo nên diện mạo đặc trưng cho công trình. Không chỉ là nơi trưng bày hiện vật, tòa nhà còn tự thân mang giá trị lịch sử và kiến trúc, trở thành một phần di sản văn hóa của thủ đô."
          },
          {
            "vi": "Đứng trước công trình, du khách có thể cảm nhận sự giao thoa giữa các lớp thời gian: một kiến trúc được hình thành từ đầu thế kỷ XX, nay trở thành không gian lưu giữ những câu chuyện kéo dài hàng nghìn năm lịch sử dân tộc.",
            "en": "Đứng trước công trình, du khách có thể cảm nhận sự giao thoa giữa các lớp thời gian: một kiến trúc được hình thành từ đầu thế kỷ XX, nay trở thành không gian lưu giữ những câu chuyện kéo dài hàng nghìn năm lịch sử dân tộc."
          }
        ]
      },
      {
        "heading": {
          "vi": "Trở về buổi đầu hình thành cộng đồng người Việt",
          "en": "Trở về buổi đầu hình thành cộng đồng người Việt"
        },
        "body": [
          {
            "vi": "Hành trình khám phá lịch sử tại bảo tàng bắt đầu từ những dấu tích xa xưa nhất về sự xuất hiện và phát triển của con người trên lãnh thổ Việt Nam. Những công cụ bằng đá, đồ gốm, đồ trang sức và các hiện vật khảo cổ phản ánh đời sống vật chất cũng như khả năng sáng tạo của cư dân thời tiền sử.",
            "en": "Hành trình khám phá lịch sử tại bảo tàng bắt đầu từ những dấu tích xa xưa nhất về sự xuất hiện và phát triển của con người trên lãnh thổ Việt Nam. Những công cụ bằng đá, đồ gốm, đồ trang sức và các hiện vật khảo cổ phản ánh đời sống vật chất cũng như khả năng sáng tạo của cư dân thời tiền sử."
          },
          {
            "vi": "Qua các hiện vật, người xem có thể hình dung quá trình con người thích nghi với môi trường tự nhiên, từng bước biết chế tác công cụ, phát triển hoạt động sản xuất và hình thành những cộng đồng cư dân ổn định.",
            "en": "Qua các hiện vật, người xem có thể hình dung quá trình con người thích nghi với môi trường tự nhiên, từng bước biết chế tác công cụ, phát triển hoạt động sản xuất và hình thành những cộng đồng cư dân ổn định."
          },
          {
            "vi": "Đặc biệt, các di vật thuộc những nền văn hóa khảo cổ như Sơn Vi, Hòa Bình, Bắc Sơn và Phùng Nguyên cho thấy sự phát triển liên tục của đời sống con người trên vùng đất Việt Nam. Từ những hoạt động săn bắt, hái lượm ban đầu đến sự xuất hiện của nông nghiệp và nghề thủ công, mỗi giai đoạn đều đánh dấu một bước tiến quan trọng trong lịch sử phát triển xã hội.",
            "en": "Đặc biệt, các di vật thuộc những nền văn hóa khảo cổ như Sơn Vi, Hòa Bình, Bắc Sơn và Phùng Nguyên cho thấy sự phát triển liên tục của đời sống con người trên vùng đất Việt Nam. Từ những hoạt động săn bắt, hái lượm ban đầu đến sự xuất hiện của nông nghiệp và nghề thủ công, mỗi giai đoạn đều đánh dấu một bước tiến quan trọng trong lịch sử phát triển xã hội."
          },
          {
            "vi": "Những hiện vật tưởng chừng nhỏ bé lại mang ý nghĩa lớn lao, bởi chúng giúp tái hiện một phần đời sống của tổ tiên, đồng thời cho thấy nền tảng văn hóa đã được hình thành từ rất sớm trên mảnh đất này.",
            "en": "Những hiện vật tưởng chừng nhỏ bé lại mang ý nghĩa lớn lao, bởi chúng giúp tái hiện một phần đời sống của tổ tiên, đồng thời cho thấy nền tảng văn hóa đã được hình thành từ rất sớm trên mảnh đất này."
          }
        ]
      },
      {
        "heading": {
          "vi": "Văn minh Đông Sơn và dấu ấn thời đại dựng nước",
          "en": "Văn minh Đông Sơn và dấu ấn thời đại dựng nước"
        },
        "body": [
          {
            "vi": "Một trong những điểm nhấn nổi bật của Bảo tàng Lịch sử Quốc gia là bộ sưu tập hiện vật thuộc văn hóa Đông Sơn – nền văn hóa khảo cổ tiêu biểu gắn với thời kỳ các nhà nước đầu tiên của người Việt.",
            "en": "Một trong những điểm nhấn nổi bật của Bảo tàng Lịch sử Quốc gia là bộ sưu tập hiện vật thuộc văn hóa Đông Sơn – nền văn hóa khảo cổ tiêu biểu gắn với thời kỳ các nhà nước đầu tiên của người Việt."
          },
          {
            "vi": "Nhắc đến văn hóa Đông Sơn, không thể không nhắc đến trống đồng – biểu tượng đặc sắc của nền văn minh Việt cổ. Những chiếc trống đồng với hoa văn hình học, hình người, chim muông và các hoạt động sinh hoạt cộng đồng thể hiện trình độ kỹ thuật đúc đồng tinh xảo, đồng thời phản ánh đời sống tinh thần phong phú của cư dân thời bấy giờ.",
            "en": "Nhắc đến văn hóa Đông Sơn, không thể không nhắc đến trống đồng – biểu tượng đặc sắc của nền văn minh Việt cổ. Những chiếc trống đồng với hoa văn hình học, hình người, chim muông và các hoạt động sinh hoạt cộng đồng thể hiện trình độ kỹ thuật đúc đồng tinh xảo, đồng thời phản ánh đời sống tinh thần phong phú của cư dân thời bấy giờ."
          },
          {
            "vi": "Các họa tiết trên mặt trống không chỉ mang giá trị trang trí mà còn chứa đựng nhiều thông tin về tín ngưỡng, lao động, sản xuất và tổ chức cộng đồng. Hình ảnh người giã gạo, người múa, thuyền bè hay chim Lạc góp phần tái hiện một xã hội đã có sự phát triển đáng kể về kinh tế và văn hóa.",
            "en": "Các họa tiết trên mặt trống không chỉ mang giá trị trang trí mà còn chứa đựng nhiều thông tin về tín ngưỡng, lao động, sản xuất và tổ chức cộng đồng. Hình ảnh người giã gạo, người múa, thuyền bè hay chim Lạc góp phần tái hiện một xã hội đã có sự phát triển đáng kể về kinh tế và văn hóa."
          },
          {
            "vi": "Bên cạnh trống đồng, các hiện vật như vũ khí, công cụ lao động, đồ trang sức và đồ dùng sinh hoạt cũng cho thấy sự phát triển của kỹ thuật luyện kim và khả năng chế tác thủ công của người Việt cổ.",
            "en": "Bên cạnh trống đồng, các hiện vật như vũ khí, công cụ lao động, đồ trang sức và đồ dùng sinh hoạt cũng cho thấy sự phát triển của kỹ thuật luyện kim và khả năng chế tác thủ công của người Việt cổ."
          },
          {
            "vi": "Qua không gian trưng bày này, du khách có thể hiểu rõ hơn về những nền tảng văn minh đầu tiên, nơi các giá trị văn hóa và tinh thần dân tộc từng bước được hình thành.",
            "en": "Qua không gian trưng bày này, du khách có thể hiểu rõ hơn về những nền tảng văn minh đầu tiên, nơi các giá trị văn hóa và tinh thần dân tộc từng bước được hình thành."
          }
        ]
      },
      {
        "heading": {
          "vi": "Dấu ấn các triều đại phong kiến trong lịch sử dân tộc",
          "en": "Dấu ấn các triều đại phong kiến trong lịch sử dân tộc"
        },
        "body": [
          {
            "vi": "Tiếp nối hành trình thời gian là không gian giới thiệu những giai đoạn phát triển của đất nước dưới các triều đại phong kiến. Đây là thời kỳ lịch sử ghi dấu sự hình thành và hoàn thiện của nhà nước quân chủ, sự phát triển của văn hóa, kinh tế và những cuộc đấu tranh bảo vệ nền độc lập dân tộc.",
            "en": "Tiếp nối hành trình thời gian là không gian giới thiệu những giai đoạn phát triển của đất nước dưới các triều đại phong kiến. Đây là thời kỳ lịch sử ghi dấu sự hình thành và hoàn thiện của nhà nước quân chủ, sự phát triển của văn hóa, kinh tế và những cuộc đấu tranh bảo vệ nền độc lập dân tộc."
          },
          {
            "vi": "Từ thời kỳ Bắc thuộc và các cuộc khởi nghĩa giành quyền tự chủ đến những triều đại Ngô, Đinh, Tiền Lê, Lý, Trần, Lê và Nguyễn, mỗi giai đoạn đều để lại những dấu ấn riêng.",
            "en": "Từ thời kỳ Bắc thuộc và các cuộc khởi nghĩa giành quyền tự chủ đến những triều đại Ngô, Đinh, Tiền Lê, Lý, Trần, Lê và Nguyễn, mỗi giai đoạn đều để lại những dấu ấn riêng."
          },
          {
            "vi": "Những hiện vật được giới thiệu tại bảo tàng giúp người xem hình dung rõ hơn về đời sống cung đình, hoạt động sản xuất, tín ngưỡng và trình độ nghệ thuật của người Việt qua từng thời kỳ. Đặc biệt, các bộ sưu tập gốm sứ, đồ đồng, đồ vàng bạc và những tác phẩm điêu khắc cho thấy sự phát triển phong phú của mỹ thuật truyền thống.",
            "en": "Những hiện vật được giới thiệu tại bảo tàng giúp người xem hình dung rõ hơn về đời sống cung đình, hoạt động sản xuất, tín ngưỡng và trình độ nghệ thuật của người Việt qua từng thời kỳ. Đặc biệt, các bộ sưu tập gốm sứ, đồ đồng, đồ vàng bạc và những tác phẩm điêu khắc cho thấy sự phát triển phong phú của mỹ thuật truyền thống."
          },
          {
            "vi": "Không chỉ phản ánh đời sống vật chất, các hiện vật còn cho thấy tinh thần độc lập, ý thức tự chủ và khát vọng xây dựng một quốc gia vững mạnh của các thế hệ cha ông.",
            "en": "Không chỉ phản ánh đời sống vật chất, các hiện vật còn cho thấy tinh thần độc lập, ý thức tự chủ và khát vọng xây dựng một quốc gia vững mạnh của các thế hệ cha ông."
          },
          {
            "vi": "Đứng trước những dấu tích lịch sử ấy, người xem có thể cảm nhận rõ hơn chiều sâu của nền văn hiến Việt Nam, được hình thành và bồi đắp qua hàng nghìn năm dựng nước và giữ nước.",
            "en": "Đứng trước những dấu tích lịch sử ấy, người xem có thể cảm nhận rõ hơn chiều sâu của nền văn hiến Việt Nam, được hình thành và bồi đắp qua hàng nghìn năm dựng nước và giữ nước."
          }
        ]
      },
      {
        "heading": {
          "vi": "Nghệ thuật Chăm Pa – Dấu ấn của một nền văn minh rực rỡ",
          "en": "Nghệ thuật Chăm Pa – Dấu ấn của một nền văn minh rực rỡ"
        },
        "body": [
          {
            "vi": "Bên cạnh những hiện vật gắn với lịch sử các triều đại Việt Nam, bộ sưu tập điêu khắc Chăm Pa cũng là một nội dung đặc biệt thu hút sự quan tâm của khách tham quan.",
            "en": "Bên cạnh những hiện vật gắn với lịch sử các triều đại Việt Nam, bộ sưu tập điêu khắc Chăm Pa cũng là một nội dung đặc biệt thu hút sự quan tâm của khách tham quan."
          },
          {
            "vi": "Nền văn minh Chăm Pa từng phát triển rực rỡ tại khu vực miền Trung Việt Nam, để lại nhiều dấu tích kiến trúc, điêu khắc và tín ngưỡng có giá trị. Các tác phẩm điêu khắc đá với hình tượng thần linh, vũ nữ, linh vật và những họa tiết trang trí tinh xảo phản ánh đời sống tôn giáo cũng như trình độ nghệ thuật đặc sắc của cư dân Chăm Pa.",
            "en": "Nền văn minh Chăm Pa từng phát triển rực rỡ tại khu vực miền Trung Việt Nam, để lại nhiều dấu tích kiến trúc, điêu khắc và tín ngưỡng có giá trị. Các tác phẩm điêu khắc đá với hình tượng thần linh, vũ nữ, linh vật và những họa tiết trang trí tinh xảo phản ánh đời sống tôn giáo cũng như trình độ nghệ thuật đặc sắc của cư dân Chăm Pa."
          },
          {
            "vi": "Trong đó, nghệ thuật điêu khắc chịu ảnh hưởng sâu sắc của Hindu giáo và Phật giáo, thể hiện qua các hình tượng như thần Shiva, Vishnu, Ganesha cùng nhiều biểu tượng tôn giáo khác.",
            "en": "Trong đó, nghệ thuật điêu khắc chịu ảnh hưởng sâu sắc của Hindu giáo và Phật giáo, thể hiện qua các hình tượng như thần Shiva, Vishnu, Ganesha cùng nhiều biểu tượng tôn giáo khác."
          },
          {
            "vi": "Những đường nét mềm mại, bố cục cân đối và kỹ thuật chạm khắc công phu khiến mỗi tác phẩm trở thành một dấu ấn nghệ thuật độc đáo. Không chỉ mang giá trị thẩm mỹ, các hiện vật còn giúp người xem hiểu thêm về sự giao lưu văn hóa giữa các cộng đồng cư dân trong lịch sử Việt Nam.",
            "en": "Những đường nét mềm mại, bố cục cân đối và kỹ thuật chạm khắc công phu khiến mỗi tác phẩm trở thành một dấu ấn nghệ thuật độc đáo. Không chỉ mang giá trị thẩm mỹ, các hiện vật còn giúp người xem hiểu thêm về sự giao lưu văn hóa giữa các cộng đồng cư dân trong lịch sử Việt Nam."
          },
          {
            "vi": "Đây cũng là minh chứng cho sự đa dạng văn hóa của đất nước, nơi nhiều nền văn minh cùng tồn tại, phát triển và để lại những di sản quý giá cho các thế hệ sau.",
            "en": "Đây cũng là minh chứng cho sự đa dạng văn hóa của đất nước, nơi nhiều nền văn minh cùng tồn tại, phát triển và để lại những di sản quý giá cho các thế hệ sau."
          }
        ]
      },
      {
        "heading": {
          "vi": "Từ những cuộc đấu tranh giành độc lập đến Việt Nam hiện đại",
          "en": "Từ những cuộc đấu tranh giành độc lập đến Việt Nam hiện đại"
        },
        "body": [
          {
            "vi": "Một phần quan trọng khác trong hệ thống trưng bày của Bảo tàng Lịch sử Quốc gia là những tư liệu, hình ảnh và hiện vật phản ánh lịch sử Việt Nam từ giữa thế kỷ XIX đến nay.",
            "en": "Một phần quan trọng khác trong hệ thống trưng bày của Bảo tàng Lịch sử Quốc gia là những tư liệu, hình ảnh và hiện vật phản ánh lịch sử Việt Nam từ giữa thế kỷ XIX đến nay."
          },
          {
            "vi": "Đây là giai đoạn đất nước trải qua nhiều biến động lớn, bắt đầu từ quá trình thực dân Pháp xâm lược, các phong trào yêu nước và những cuộc đấu tranh giải phóng dân tộc. Những tư liệu được lưu giữ giúp người xem hiểu rõ hơn về bối cảnh lịch sử, sự hy sinh của các thế hệ người Việt Nam và quá trình hình thành những phong trào cách mạng.",
            "en": "Đây là giai đoạn đất nước trải qua nhiều biến động lớn, bắt đầu từ quá trình thực dân Pháp xâm lược, các phong trào yêu nước và những cuộc đấu tranh giải phóng dân tộc. Những tư liệu được lưu giữ giúp người xem hiểu rõ hơn về bối cảnh lịch sử, sự hy sinh của các thế hệ người Việt Nam và quá trình hình thành những phong trào cách mạng."
          },
          {
            "vi": "Đặc biệt, những dấu mốc quan trọng như Cách mạng Tháng Tám năm 1945, sự ra đời của nước Việt Nam Dân chủ Cộng hòa, chiến thắng Điện Biên Phủ năm 1954 và Đại thắng mùa Xuân năm 1975 được thể hiện thông qua hệ thống hình ảnh, tài liệu và hiện vật có giá trị.",
            "en": "Đặc biệt, những dấu mốc quan trọng như Cách mạng Tháng Tám năm 1945, sự ra đời của nước Việt Nam Dân chủ Cộng hòa, chiến thắng Điện Biên Phủ năm 1954 và Đại thắng mùa Xuân năm 1975 được thể hiện thông qua hệ thống hình ảnh, tài liệu và hiện vật có giá trị."
          },
          {
            "vi": "Mỗi dấu mốc không chỉ đánh dấu một bước ngoặt trong lịch sử mà còn phản ánh ý chí kiên cường, tinh thần đoàn kết và khát vọng độc lập, thống nhất của dân tộc Việt Nam.",
            "en": "Mỗi dấu mốc không chỉ đánh dấu một bước ngoặt trong lịch sử mà còn phản ánh ý chí kiên cường, tinh thần đoàn kết và khát vọng độc lập, thống nhất của dân tộc Việt Nam."
          },
          {
            "vi": "Qua những câu chuyện được lưu giữ, du khách có thể hiểu sâu hơn về hành trình đấu tranh đầy gian khổ để xây dựng một đất nước hòa bình, độc lập và phát triển như ngày hôm nay.",
            "en": "Qua những câu chuyện được lưu giữ, du khách có thể hiểu sâu hơn về hành trình đấu tranh đầy gian khổ để xây dựng một đất nước hòa bình, độc lập và phát triển như ngày hôm nay."
          }
        ]
      },
      {
        "heading": {
          "vi": "Những hiện vật – Chứng nhân không lời của lịch sử",
          "en": "Những hiện vật – Chứng nhân không lời của lịch sử"
        },
        "body": [
          {
            "vi": "Điều làm nên sức hấp dẫn đặc biệt của Bảo tàng Lịch sử Quốc gia không chỉ nằm ở quy mô bộ sưu tập mà còn ở giá trị của từng hiện vật được lưu giữ.",
            "en": "Điều làm nên sức hấp dẫn đặc biệt của Bảo tàng Lịch sử Quốc gia không chỉ nằm ở quy mô bộ sưu tập mà còn ở giá trị của từng hiện vật được lưu giữ."
          },
          {
            "vi": "Từ trống đồng Đông Sơn, những món đồ gốm cổ, tượng điêu khắc đá đến các tài liệu và kỷ vật cách mạng, mỗi hiện vật đều mang trong mình một câu chuyện riêng. Có những hiện vật phản ánh trình độ kỹ thuật của người xưa, có những hiện vật gắn với đời sống tín ngưỡng, và cũng có những kỷ vật là minh chứng cho những thời khắc quan trọng của lịch sử dân tộc.",
            "en": "Từ trống đồng Đông Sơn, những món đồ gốm cổ, tượng điêu khắc đá đến các tài liệu và kỷ vật cách mạng, mỗi hiện vật đều mang trong mình một câu chuyện riêng. Có những hiện vật phản ánh trình độ kỹ thuật của người xưa, có những hiện vật gắn với đời sống tín ngưỡng, và cũng có những kỷ vật là minh chứng cho những thời khắc quan trọng của lịch sử dân tộc."
          },
          {
            "vi": "Đáng chú ý, bảo tàng hiện lưu giữ nhiều bảo vật quốc gia, trong đó có những hiện vật tiêu biểu như Mộ thuyền Việt Khê và nhiều sưu tập khảo cổ quý giá. Đây không chỉ là những di sản có giá trị về mặt lịch sử mà còn là nguồn tư liệu quan trọng phục vụ nghiên cứu văn hóa và khảo cổ học.",
            "en": "Đáng chú ý, bảo tàng hiện lưu giữ nhiều bảo vật quốc gia, trong đó có những hiện vật tiêu biểu như Mộ thuyền Việt Khê và nhiều sưu tập khảo cổ quý giá. Đây không chỉ là những di sản có giá trị về mặt lịch sử mà còn là nguồn tư liệu quan trọng phục vụ nghiên cứu văn hóa và khảo cổ học."
          },
          {
            "vi": "Đứng trước những hiện vật đã tồn tại qua hàng trăm, hàng nghìn năm, người xem có thể cảm nhận rõ hơn sự tiếp nối giữa quá khứ và hiện tại. Những gì từng thuộc về đời sống của tổ tiên nay trở thành tài sản văn hóa chung, cần được bảo tồn và truyền lại cho các thế hệ tương lai.",
            "en": "Đứng trước những hiện vật đã tồn tại qua hàng trăm, hàng nghìn năm, người xem có thể cảm nhận rõ hơn sự tiếp nối giữa quá khứ và hiện tại. Những gì từng thuộc về đời sống của tổ tiên nay trở thành tài sản văn hóa chung, cần được bảo tồn và truyền lại cho các thế hệ tương lai."
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi lịch sử trở thành bài học cho thế hệ hôm nay",
          "en": "Khi lịch sử trở thành bài học cho thế hệ hôm nay"
        },
        "body": [
          {
            "vi": "Rời khỏi không gian trưng bày, điều còn đọng lại sau chuyến tham quan không chỉ là những kiến thức về các triều đại hay những sự kiện lịch sử, mà còn là cảm nhận sâu sắc hơn về hành trình hình thành và phát triển của dân tộc Việt Nam.",
            "en": "Rời khỏi không gian trưng bày, điều còn đọng lại sau chuyến tham quan không chỉ là những kiến thức về các triều đại hay những sự kiện lịch sử, mà còn là cảm nhận sâu sắc hơn về hành trình hình thành và phát triển của dân tộc Việt Nam."
          },
          {
            "vi": "Đối với học sinh, sinh viên và người trẻ, Bảo tàng Lịch sử Quốc gia là một không gian học tập trực quan và giàu ý nghĩa. Thay vì chỉ tiếp cận lịch sử thông qua sách vở, mỗi người có thể trực tiếp quan sát những hiện vật, hình ảnh và tư liệu gốc, từ đó hình dung rõ hơn về cuộc sống của con người trong từng thời kỳ.",
            "en": "Đối với học sinh, sinh viên và người trẻ, Bảo tàng Lịch sử Quốc gia là một không gian học tập trực quan và giàu ý nghĩa. Thay vì chỉ tiếp cận lịch sử thông qua sách vở, mỗi người có thể trực tiếp quan sát những hiện vật, hình ảnh và tư liệu gốc, từ đó hình dung rõ hơn về cuộc sống của con người trong từng thời kỳ."
          },
          {
            "vi": "Mỗi hiện vật đều góp phần nhắc nhở chúng ta về những thành tựu, những hy sinh và cả những bài học được tích lũy qua hàng nghìn năm lịch sử. Đó là nền tảng để thế hệ hôm nay hiểu hơn về nguồn cội, trân trọng những giá trị văn hóa và có trách nhiệm hơn trong việc gìn giữ di sản dân tộc.",
            "en": "Mỗi hiện vật đều góp phần nhắc nhở chúng ta về những thành tựu, những hy sinh và cả những bài học được tích lũy qua hàng nghìn năm lịch sử. Đó là nền tảng để thế hệ hôm nay hiểu hơn về nguồn cội, trân trọng những giá trị văn hóa và có trách nhiệm hơn trong việc gìn giữ di sản dân tộc."
          },
          {
            "vi": "Bởi lịch sử không chỉ thuộc về quá khứ. Lịch sử còn là nền tảng tạo nên bản sắc của hiện tại và là hành trang để mỗi thế hệ tiếp tục viết nên câu chuyện của tương lai.",
            "en": "Bởi lịch sử không chỉ thuộc về quá khứ. Lịch sử còn là nền tảng tạo nên bản sắc của hiện tại và là hành trang để mỗi thế hệ tiếp tục viết nên câu chuyện của tương lai."
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Lưu ý quan trọng: Cơ sở 1 tại số 1 Tràng Tiền tạm thời đóng cửa hệ thống trưng bày thường xuyên để cải tạo, nâng cấp từ ngày 15/12/2025. Cơ sở 2 tại số 216 Trần Quang Khải tiếp tục đón khách tham quan.",
        "en": "Lưu ý quan trọng: Cơ sở 1 tại số 1 Tràng Tiền tạm thời đóng cửa hệ thống trưng bày thường xuyên để cải tạo, nâng cấp từ ngày 15/12/2025. Cơ sở 2 tại số 216 Trần Quang Khải tiếp tục đón khách tham quan."
      },
      {
        "vi": "Giá vé: Nên kiểm tra mức giá và chính sách ưu đãi mới nhất trên website chính thức trước khi đến.",
        "en": "Giá vé: Nên kiểm tra mức giá và chính sách ưu đãi mới nhất trên website chính thức trước khi đến."
      },
      {
        "vi": "Thời lượng gợi ý: Khoảng 1,5–2 giờ cho một cơ sở, tùy thời gian tìm hiểu các khu trưng bày.",
        "en": "Thời lượng gợi ý: Khoảng 1,5–2 giờ cho một cơ sở, tùy thời gian tìm hiểu các khu trưng bày."
      },
      {
        "vi": "Gợi ý kết hợp: Có thể kết hợp tham quan Nhà hát Lớn Hà Nội, khu vực Hồ Hoàn Kiếm và các công trình kiến trúc Pháp cổ tại trung tâm thủ đô.",
        "en": "Gợi ý kết hợp: Có thể kết hợp tham quan Nhà hát Lớn Hà Nội, khu vực Hồ Hoàn Kiếm và các công trình kiến trúc Pháp cổ tại trung tâm thủ đô."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Hoàn Kiếm",
      "Lịch sử",
      "Văn hoá Hà Nội"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924694005,
    "views": 54300,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20L%E1%BB%8Bch%20s%E1%BB%AD%20Qu%E1%BB%91c%20gia%201%20Tr%C3%A0ng%20Ti%E1%BB%81n%20Ho%C3%A0n%20Ki%E1%BA%BFm%20H%C3%A0%20N%E1%BB%99i"
  },
  {
    "id": "bao-tang-dan-toc-hoc",
    "slug": "bao-tang-dan-toc-hoc",
    "title": {
      "vi": "Bảo tàng Dân tộc học Việt Nam - Hành trình khám phá sắc màu văn hóa 54 dân tộc",
      "en": "Vietnam Museum of Ethnology – Exploring the Colours of 54 Ethnic Groups"
    },
    "excerpt": {
      "vi": "Giữa lòng Hà Nội, Bảo tàng Dân tộc học Việt Nam mở ra một không gian văn hóa đặc biệt, nơi những câu chuyện về đời sống, phong tục và bản sắc của 54 dân tộc được tái hiện qua từng hiện vật, công trình kiến trúc và hoạt động trải nghiệm. Không chỉ là nơi lưu gi",
      "en": "Giữa lòng Hà Nội, Bảo tàng Dân tộc học Việt Nam mở ra một không gian văn hóa đặc biệt, nơi những câu chuyện về đời sống, phong tục và bản sắc của 54 dân tộc được tái hiện qua từng hiện vật, công trình kiến trúc và hoạt động trải nghiệm. Không chỉ là nơi lưu gi"
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Người lớn 40.000đ; sinh viên 20.000đ; học sinh 10.000đ; trẻ dưới 6 tuổi miễn phí",
      "en": "Adults 40,000 VND; University students 20,000 VND; School pupils 10,000 VND; Under 6: Free"
    },
    "district": "Cầu Giấy",
    "address": "Đường Nguyễn Văn Huyên, phường Nghĩa Đô, Cầu Giấy, Hà Nội",
    "openingHours": {
      "vi": "08:30–17:30, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai & Tết Nguyên đán.",
      "en": "8:30 AM – 5:30 PM, Tue – Sun. Closed Mondays & Lunar New Year."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Địa chỉ: Đường Nguyễn Văn Huyên, phường Nghĩa Đô, Hà Nội. Giờ mở cửa: 08:30 - 17:30 hằng ngày. Bảo tàng đóng cửa vào thứ Hai và dịp Tết Nguyên đán. Giá vé tham khảo: Người lớn: 40.000 đồng/người. Sinh viên: 20.000 đồng/người. Học sinh: 10.000 đồng/người. Trẻ em dưới 6 tuổi: Miễn phí. Một số đối tượng được hưởng chính s",
      "en": "Open to visitors year-round. Please verify opening days before visiting."
    },
    "heroImage": "assets/articles/doc-kixha2p1m7zd24d.jpg",
    "gallery": [
      {
        "src": "assets/articles/doc-kixha2p1m7zd24d.jpg",
        "caption": "Toàn cảnh Bảo tàng Dân tộc học Việt Nam với khuôn viên xanh và kiến trúc đặc trưng."
      },
      {
        "src": "assets/articles/doc-kixjt10gthi3yob.jpg",
        "caption": "Kiến trúc tòa Trống Đồng - một trong những công trình trưng bày chính của bảo tàng."
      },
      {
        "src": "assets/articles/doc-kix54t0tcwpnptr.jpg",
        "caption": "Không gian trưng bày trang phục truyền thống của các dân tộc Việt Nam."
      },
      {
        "src": "assets/articles/doc-kixhctt0xiervy.jpg",
        "caption": "Toàn cảnh tòa Cánh Diều trong khuôn viên bảo tàng."
      },
      {
        "src": "assets/articles/doc-kix7moxqrkbxp89.jpg",
        "caption": "Nhà trình tường của người Hà Nhì với vật liệu đất truyền thống."
      },
      {
        "src": "assets/articles/doc-kixb40wfswniioh.jpg",
        "caption": "Nhà rông của người Ba Na với kết cấu mái cao đặc trưng."
      },
      {
        "src": "assets/articles/doc-kixt2iqc8ch233u.jpg",
        "caption": "Không gian bên trong nhà dài của người Ê Đê."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Giới thiệu"
        },
        "body": [
          {
            "vi": "*Giữa lòng Hà Nội, Bảo tàng Dân tộc học Việt Nam mở ra một không gian văn hóa đặc biệt, nơi những câu chuyện về đời sống, phong tục và bản sắc của 54 dân tộc được tái hiện qua từng hiện vật, công trình kiến trúc và hoạt động trải nghiệm. Không chỉ là nơi lưu giữ những giá trị văn hóa truyền thống, bảo tàng còn đưa du khách đến gần hơn với sự đa dạng trong đời sống của các cộng đồng dân tộc, từ miền núi phía Bắc đến Tây Nguyên và những vùng đất xa hơn trong khu vực Đông Nam Á. Mỗi không gian trưng bày là một lát cắt văn hóa, giúp người xem hiểu thêm về lịch sử, con người và những giá trị được gìn giữ qua nhiều thế hệ.*",
            "en": "*Giữa lòng Hà Nội, Bảo tàng Dân tộc học Việt Nam mở ra một không gian văn hóa đặc biệt, nơi những câu chuyện về đời sống, phong tục và bản sắc của 54 dân tộc được tái hiện qua từng hiện vật, công trình kiến trúc và hoạt động trải nghiệm. Không chỉ là nơi lưu giữ những giá trị văn hóa truyền thống, bảo tàng còn đưa du khách đến gần hơn với sự đa dạng trong đời sống của các cộng đồng dân tộc, từ miền núi phía Bắc đến Tây Nguyên và những vùng đất xa hơn trong khu vực Đông Nam Á. Mỗi không gian trưng bày là một lát cắt văn hóa, giúp người xem hiểu thêm về lịch sử, con người và những giá trị được gìn giữ qua nhiều thế hệ.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Nơi hội tụ bản sắc văn hóa 54 dân tộc",
          "en": "Nơi hội tụ bản sắc văn hóa 54 dân tộc"
        },
        "body": [
          {
            "vi": "Tọa lạc trên đường Nguyễn Văn Huyên, phường Nghĩa Đô, Hà Nội, Bảo tàng Dân tộc học Việt Nam là một trong những địa chỉ văn hóa tiêu biểu của thủ đô. Với diện tích gần 4,5ha, bảo tàng là nơi nghiên cứu, sưu tầm, bảo quản và giới thiệu những giá trị văn hóa của các dân tộc Việt Nam cũng như một số cộng đồng trên thế giới.",
            "en": "Tọa lạc trên đường Nguyễn Văn Huyên, phường Nghĩa Đô, Hà Nội, Bảo tàng Dân tộc học Việt Nam là một trong những địa chỉ văn hóa tiêu biểu của thủ đô. Với diện tích gần 4,5ha, bảo tàng là nơi nghiên cứu, sưu tầm, bảo quản và giới thiệu những giá trị văn hóa của các dân tộc Việt Nam cũng như một số cộng đồng trên thế giới."
          },
          {
            "vi": "Ý tưởng xây dựng bảo tàng được hình thành từ những năm 1980, trong bối cảnh đất nước còn gặp nhiều khó khăn. Ngày 24/10/1995, Thủ tướng Chính phủ ban hành quyết định thành lập Bảo tàng Dân tộc học Việt Nam. Đến ngày 12/11/1997, bảo tàng chính thức khánh thành và mở cửa đón công chúng, với sự tham dự của Phó Chủ tịch nước Nguyễn Thị Bình và Tổng thống Pháp Jacques Chirac.",
            "en": "Ý tưởng xây dựng bảo tàng được hình thành từ những năm 1980, trong bối cảnh đất nước còn gặp nhiều khó khăn. Ngày 24/10/1995, Thủ tướng Chính phủ ban hành quyết định thành lập Bảo tàng Dân tộc học Việt Nam. Đến ngày 12/11/1997, bảo tàng chính thức khánh thành và mở cửa đón công chúng, với sự tham dự của Phó Chủ tịch nước Nguyễn Thị Bình và Tổng thống Pháp Jacques Chirac."
          },
          {
            "vi": "Công trình được thiết kế bởi kiến trúc sư Hà Đức Lịnh, người dân tộc Tày, cùng sự tham gia của nữ kiến trúc sư người Pháp Véronique Dollfus. Không gian bảo tàng được tổ chức thành ba khu vực chính: tòa Trống Đồng, khu trưng bày ngoài trời – Vườn Kiến trúc và tòa Cánh Diều. Mỗi khu vực mang một cách tiếp cận riêng, góp phần tạo nên bức tranh toàn diện về đời sống và văn hóa của các cộng đồng dân tộc.",
            "en": "Công trình được thiết kế bởi kiến trúc sư Hà Đức Lịnh, người dân tộc Tày, cùng sự tham gia của nữ kiến trúc sư người Pháp Véronique Dollfus. Không gian bảo tàng được tổ chức thành ba khu vực chính: tòa Trống Đồng, khu trưng bày ngoài trời – Vườn Kiến trúc và tòa Cánh Diều. Mỗi khu vực mang một cách tiếp cận riêng, góp phần tạo nên bức tranh toàn diện về đời sống và văn hóa của các cộng đồng dân tộc."
          },
          {
            "vi": "Không chỉ dừng lại ở việc trưng bày hiện vật, bảo tàng còn thường xuyên tổ chức các hoạt động trình diễn văn hóa, chương trình giáo dục và trải nghiệm dành cho công chúng. Qua đó, những giá trị truyền thống không chỉ được lưu giữ mà còn có cơ hội tiếp tục lan tỏa trong đời sống hiện đại.",
            "en": "Không chỉ dừng lại ở việc trưng bày hiện vật, bảo tàng còn thường xuyên tổ chức các hoạt động trình diễn văn hóa, chương trình giáo dục và trải nghiệm dành cho công chúng. Qua đó, những giá trị truyền thống không chỉ được lưu giữ mà còn có cơ hội tiếp tục lan tỏa trong đời sống hiện đại."
          },
          {
            "vi": "![Kiến trúc tòa Trống Đồng - một trong những công trình trưng bày chính của bảo tàng.](assets/articles/doc-kixjt10gthi3yob.jpg)",
            "en": "![Kiến trúc tòa Trống Đồng - một trong những công trình trưng bày chính của bảo tàng.](assets/articles/doc-kixjt10gthi3yob.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Tòa Trống Đồng - Bức tranh văn hóa từ 54 dân tộc",
          "en": "Tòa Trống Đồng - Bức tranh văn hóa từ 54 dân tộc"
        },
        "body": [
          {
            "vi": "Là không gian trưng bày thường xuyên về các dân tộc Việt Nam, tòa Trống Đồng đưa du khách khám phá đời sống văn hóa của 54 cộng đồng dân tộc thông qua hệ thống hiện vật, hình ảnh, phim tư liệu và những không gian tái hiện sinh động.",
            "en": "Là không gian trưng bày thường xuyên về các dân tộc Việt Nam, tòa Trống Đồng đưa du khách khám phá đời sống văn hóa của 54 cộng đồng dân tộc thông qua hệ thống hiện vật, hình ảnh, phim tư liệu và những không gian tái hiện sinh động."
          },
          {
            "vi": "Tại đây, các bộ sưu tập được sắp xếp theo từng nhóm dân tộc và đặc trưng văn hóa, từ ngôn ngữ, trang phục, đồ dùng sinh hoạt đến hoạt động sản xuất, tín ngưỡng và phong tục tập quán. Những chiếc váy thổ cẩm rực rỡ, trang sức bạc, nhạc cụ dân gian hay nông cụ truyền thống đều phản ánh sự khéo léo, sáng tạo và khả năng thích nghi của con người trong từng điều kiện sống.",
            "en": "Tại đây, các bộ sưu tập được sắp xếp theo từng nhóm dân tộc và đặc trưng văn hóa, từ ngôn ngữ, trang phục, đồ dùng sinh hoạt đến hoạt động sản xuất, tín ngưỡng và phong tục tập quán. Những chiếc váy thổ cẩm rực rỡ, trang sức bạc, nhạc cụ dân gian hay nông cụ truyền thống đều phản ánh sự khéo léo, sáng tạo và khả năng thích nghi của con người trong từng điều kiện sống."
          },
          {
            "vi": "Mỗi hiện vật đều gắn với một câu chuyện riêng về cộng đồng đã tạo ra và sử dụng chúng. Nếu trang phục thể hiện quan niệm thẩm mỹ, dấu hiệu nhận diện và bản sắc của từng dân tộc, thì các vật dụng sinh hoạt lại cho thấy cách con người tổ chức cuộc sống, lao động và gắn bó với môi trường tự nhiên.",
            "en": "Mỗi hiện vật đều gắn với một câu chuyện riêng về cộng đồng đã tạo ra và sử dụng chúng. Nếu trang phục thể hiện quan niệm thẩm mỹ, dấu hiệu nhận diện và bản sắc của từng dân tộc, thì các vật dụng sinh hoạt lại cho thấy cách con người tổ chức cuộc sống, lao động và gắn bó với môi trường tự nhiên."
          },
          {
            "vi": "Đặc biệt, những không gian tái hiện nghi lễ và sinh hoạt truyền thống giúp người xem hình dung rõ hơn về đời sống tinh thần của các cộng đồng. Qua đó, sự đa dạng văn hóa không còn là những thông tin khái quát trong sách vở mà trở nên gần gũi thông qua những hình ảnh và hiện vật cụ thể.",
            "en": "Đặc biệt, những không gian tái hiện nghi lễ và sinh hoạt truyền thống giúp người xem hình dung rõ hơn về đời sống tinh thần của các cộng đồng. Qua đó, sự đa dạng văn hóa không còn là những thông tin khái quát trong sách vở mà trở nên gần gũi thông qua những hình ảnh và hiện vật cụ thể."
          },
          {
            "vi": "![Không gian trưng bày trang phục truyền thống của các dân tộc Việt Nam.](assets/articles/doc-kix54t0tcwpnptr.jpg)",
            "en": "![Không gian trưng bày trang phục truyền thống của các dân tộc Việt Nam.](assets/articles/doc-kix54t0tcwpnptr.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Tòa Cánh Diều - Kết nối văn hóa Việt Nam với thế giới",
          "en": "Tòa Cánh Diều - Kết nối văn hóa Việt Nam với thế giới"
        },
        "body": [
          {
            "vi": "Không chỉ giới thiệu văn hóa trong nước, Bảo tàng Dân tộc học Việt Nam còn mở rộng không gian khám phá đến các cộng đồng dân tộc ở khu vực Đông Nam Á và nhiều nơi trên thế giới thông qua tòa Cánh Diều.",
            "en": "Không chỉ giới thiệu văn hóa trong nước, Bảo tàng Dân tộc học Việt Nam còn mở rộng không gian khám phá đến các cộng đồng dân tộc ở khu vực Đông Nam Á và nhiều nơi trên thế giới thông qua tòa Cánh Diều."
          },
          {
            "vi": "Được đưa vào hoạt động trưng bày từ cuối năm 2013, công trình có kiến trúc lấy cảm hứng từ hình ảnh cánh diều - một hình tượng quen thuộc trong đời sống văn hóa của nhiều cộng đồng. Tòa nhà gồm bốn tầng, giới thiệu các bộ sưu tập hiện vật, hình ảnh và tư liệu về đời sống văn hóa của các dân tộc Đông Nam Á.",
            "en": "Được đưa vào hoạt động trưng bày từ cuối năm 2013, công trình có kiến trúc lấy cảm hứng từ hình ảnh cánh diều - một hình tượng quen thuộc trong đời sống văn hóa của nhiều cộng đồng. Tòa nhà gồm bốn tầng, giới thiệu các bộ sưu tập hiện vật, hình ảnh và tư liệu về đời sống văn hóa của các dân tộc Đông Nam Á."
          },
          {
            "vi": "Thông qua những chủ đề như trang phục, đời sống thường ngày, hoạt động xã hội, nghệ thuật trình diễn và tín ngưỡng, du khách có thể nhận ra những nét tương đồng cũng như khác biệt giữa các nền văn hóa trong khu vực. Những bộ trang phục truyền thống, nhạc cụ, đồ thủ công và vật dụng sinh hoạt phản ánh sự đa dạng trong cách con người tổ chức cuộc sống và thể hiện bản sắc cộng đồng.",
            "en": "Thông qua những chủ đề như trang phục, đời sống thường ngày, hoạt động xã hội, nghệ thuật trình diễn và tín ngưỡng, du khách có thể nhận ra những nét tương đồng cũng như khác biệt giữa các nền văn hóa trong khu vực. Những bộ trang phục truyền thống, nhạc cụ, đồ thủ công và vật dụng sinh hoạt phản ánh sự đa dạng trong cách con người tổ chức cuộc sống và thể hiện bản sắc cộng đồng."
          },
          {
            "vi": "Bên cạnh đó, nhờ những bộ sưu tập được bổ sung và hiến tặng, không gian trưng bày còn từng bước mở rộng đến các khu vực như châu Á, châu Đại Dương, châu Phi và Mỹ Latinh. Qua đó, bảo tàng không chỉ là nơi tìm hiểu văn hóa Việt Nam mà còn trở thành điểm kết nối giữa các nền văn hóa trên thế giới.",
            "en": "Bên cạnh đó, nhờ những bộ sưu tập được bổ sung và hiến tặng, không gian trưng bày còn từng bước mở rộng đến các khu vực như châu Á, châu Đại Dương, châu Phi và Mỹ Latinh. Qua đó, bảo tàng không chỉ là nơi tìm hiểu văn hóa Việt Nam mà còn trở thành điểm kết nối giữa các nền văn hóa trên thế giới."
          },
          {
            "vi": "![Toàn cảnh tòa Cánh Diều trong khuôn viên bảo tàng.](assets/articles/doc-kixhctt0xiervy.jpg)",
            "en": "![Toàn cảnh tòa Cánh Diều trong khuôn viên bảo tàng.](assets/articles/doc-kixhctt0xiervy.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Vườn Kiến trúc - Những ngôi nhà kể chuyện văn hóa",
          "en": "Vườn Kiến trúc - Những ngôi nhà kể chuyện văn hóa"
        },
        "body": [
          {
            "vi": "Rời các không gian trưng bày trong nhà, du khách có thể tiếp tục hành trình tại Vườn Kiến trúc - khu trưng bày ngoài trời với không gian rộng khoảng 2ha, giới thiệu những công trình nhà ở dân gian được tái hiện theo nguyên mẫu, gắn với đời sống của nhiều dân tộc và vùng văn hóa khác nhau.",
            "en": "Rời các không gian trưng bày trong nhà, du khách có thể tiếp tục hành trình tại Vườn Kiến trúc - khu trưng bày ngoài trời với không gian rộng khoảng 2ha, giới thiệu những công trình nhà ở dân gian được tái hiện theo nguyên mẫu, gắn với đời sống của nhiều dân tộc và vùng văn hóa khác nhau."
          },
          {
            "vi": "Giữa khuôn viên xanh mát, những ngôi nhà truyền thống được đặt trong không gian mở, tạo cảm giác như một bản làng thu nhỏ giữa lòng thành phố. Du khách có thể bắt gặp nhà sàn của người Tày, nhà dài của người Ê Đê, nhà trình tường của người Hà Nhì, nhà rông của người Ba Na hay những ngôi nhà mồ đặc trưng của người Gia Rai và Cơ Tu.",
            "en": "Giữa khuôn viên xanh mát, những ngôi nhà truyền thống được đặt trong không gian mở, tạo cảm giác như một bản làng thu nhỏ giữa lòng thành phố. Du khách có thể bắt gặp nhà sàn của người Tày, nhà dài của người Ê Đê, nhà trình tường của người Hà Nhì, nhà rông của người Ba Na hay những ngôi nhà mồ đặc trưng của người Gia Rai và Cơ Tu."
          },
          {
            "vi": "Điểm đặc biệt là nhiều công trình không đơn thuần là mô hình mô phỏng mà được dựng theo nguyên mẫu, với sự tham gia trực tiếp của những người thợ đến từ cộng đồng dân tộc. Vì vậy, từng chi tiết trong kết cấu, vật liệu và cách trang trí đều mang những đặc trưng riêng, phản ánh kinh nghiệm xây dựng được tích lũy qua nhiều thế hệ.",
            "en": "Điểm đặc biệt là nhiều công trình không đơn thuần là mô hình mô phỏng mà được dựng theo nguyên mẫu, với sự tham gia trực tiếp của những người thợ đến từ cộng đồng dân tộc. Vì vậy, từng chi tiết trong kết cấu, vật liệu và cách trang trí đều mang những đặc trưng riêng, phản ánh kinh nghiệm xây dựng được tích lũy qua nhiều thế hệ."
          },
          {
            "vi": "Mỗi ngôi nhà cũng thể hiện mối quan hệ giữa con người với môi trường tự nhiên và điều kiện sinh hoạt. Từ cách lựa chọn vật liệu, bố trí không gian đến hình dáng mái nhà, tất cả đều gắn với tập quán và quan niệm sống của từng cộng đồng.",
            "en": "Mỗi ngôi nhà cũng thể hiện mối quan hệ giữa con người với môi trường tự nhiên và điều kiện sinh hoạt. Từ cách lựa chọn vật liệu, bố trí không gian đến hình dáng mái nhà, tất cả đều gắn với tập quán và quan niệm sống của từng cộng đồng."
          },
          {
            "vi": "Không chỉ tham quan từ bên ngoài, du khách còn có cơ hội bước vào một số công trình để quan sát không gian sinh hoạt bên trong. Đây là cách tiếp cận trực quan giúp người xem hiểu hơn về đời sống thường ngày, đồng thời cảm nhận được sự phong phú trong kiến trúc dân gian Việt Nam.",
            "en": "Không chỉ tham quan từ bên ngoài, du khách còn có cơ hội bước vào một số công trình để quan sát không gian sinh hoạt bên trong. Đây là cách tiếp cận trực quan giúp người xem hiểu hơn về đời sống thường ngày, đồng thời cảm nhận được sự phong phú trong kiến trúc dân gian Việt Nam."
          },
          {
            "vi": "![Nhà trình tường của người Hà Nhì với vật liệu đất truyền thống.](assets/articles/doc-kix7moxqrkbxp89.jpg)",
            "en": "![Nhà trình tường của người Hà Nhì với vật liệu đất truyền thống.](assets/articles/doc-kix7moxqrkbxp89.jpg)"
          },
          {
            "vi": "![Nhà rông của người Ba Na với kết cấu mái cao đặc trưng.](assets/articles/doc-kixb40wfswniioh.jpg)",
            "en": "![Nhà rông của người Ba Na với kết cấu mái cao đặc trưng.](assets/articles/doc-kixb40wfswniioh.jpg)"
          },
          {
            "vi": "![Không gian bên trong nhà dài của người Ê Đê.](assets/articles/doc-kixt2iqc8ch233u.jpg)",
            "en": "![Không gian bên trong nhà dài của người Ê Đê.](assets/articles/doc-kixt2iqc8ch233u.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi di sản được kể bằng những trải nghiệm sống động",
          "en": "Khi di sản được kể bằng những trải nghiệm sống động"
        },
        "body": [
          {
            "vi": "Một trong những điểm tạo nên sức hấp dẫn của Bảo tàng Dân tộc học Việt Nam là các hoạt động trải nghiệm và trình diễn văn hóa được tổ chức bên cạnh hệ thống trưng bày thường xuyên. Thay vì chỉ quan sát hiện vật qua tủ kính, du khách có cơ hội tiếp cận di sản bằng nhiều hình thức trực tiếp và sinh động hơn.",
            "en": "Một trong những điểm tạo nên sức hấp dẫn của Bảo tàng Dân tộc học Việt Nam là các hoạt động trải nghiệm và trình diễn văn hóa được tổ chức bên cạnh hệ thống trưng bày thường xuyên. Thay vì chỉ quan sát hiện vật qua tủ kính, du khách có cơ hội tiếp cận di sản bằng nhiều hình thức trực tiếp và sinh động hơn."
          },
          {
            "vi": "Vào những dịp cuối tuần và các sự kiện văn hóa, bảo tàng thường tổ chức những chương trình trình diễn nghệ thuật dân gian như múa rối nước, biểu diễn nhạc cụ truyền thống, múa dân gian và giới thiệu nghề thủ công. Những hoạt động này góp phần đưa các loại hình văn hóa vốn gắn bó với đời sống cộng đồng đến gần hơn với công chúng, đặc biệt là thế hệ trẻ.",
            "en": "Vào những dịp cuối tuần và các sự kiện văn hóa, bảo tàng thường tổ chức những chương trình trình diễn nghệ thuật dân gian như múa rối nước, biểu diễn nhạc cụ truyền thống, múa dân gian và giới thiệu nghề thủ công. Những hoạt động này góp phần đưa các loại hình văn hóa vốn gắn bó với đời sống cộng đồng đến gần hơn với công chúng, đặc biệt là thế hệ trẻ."
          },
          {
            "vi": "Các chương trình giáo dục và trải nghiệm cũng là một phần quan trọng trong hoạt động của bảo tàng. Thông qua việc tìm hiểu hiện vật, tham gia trò chơi dân gian, khám phá nghề thủ công hay trực tiếp quan sát các nghệ nhân thực hiện thao tác truyền thống, người tham gia có thể tiếp nhận kiến thức văn hóa theo cách gần gũi và dễ ghi nhớ hơn.",
            "en": "Các chương trình giáo dục và trải nghiệm cũng là một phần quan trọng trong hoạt động của bảo tàng. Thông qua việc tìm hiểu hiện vật, tham gia trò chơi dân gian, khám phá nghề thủ công hay trực tiếp quan sát các nghệ nhân thực hiện thao tác truyền thống, người tham gia có thể tiếp nhận kiến thức văn hóa theo cách gần gũi và dễ ghi nhớ hơn."
          },
          {
            "vi": "Đối với trẻ em và học sinh, đây còn là cơ hội để tìm hiểu về sự đa dạng văn hóa, hình thành ý thức tôn trọng những khác biệt và trân trọng các giá trị di sản. Những trải nghiệm thực tế giúp kiến thức trong sách vở trở nên cụ thể, đồng thời tạo sự kết nối giữa người học với đời sống văn hóa của các cộng đồng.",
            "en": "Đối với trẻ em và học sinh, đây còn là cơ hội để tìm hiểu về sự đa dạng văn hóa, hình thành ý thức tôn trọng những khác biệt và trân trọng các giá trị di sản. Những trải nghiệm thực tế giúp kiến thức trong sách vở trở nên cụ thể, đồng thời tạo sự kết nối giữa người học với đời sống văn hóa của các cộng đồng."
          }
        ]
      },
      {
        "heading": {
          "vi": "Không gian lưu giữ ký ức và kết nối các thế hệ",
          "en": "Không gian lưu giữ ký ức và kết nối các thế hệ"
        },
        "body": [
          {
            "vi": "Sau hành trình khám phá các khu trưng bày, điều đọng lại tại Bảo tàng Dân tộc học Việt Nam không chỉ là sự phong phú của những bộ sưu tập hay vẻ đẹp của các công trình kiến trúc, mà còn là nhận thức sâu sắc hơn về sự đa dạng trong đời sống văn hóa dân tộc.",
            "en": "Sau hành trình khám phá các khu trưng bày, điều đọng lại tại Bảo tàng Dân tộc học Việt Nam không chỉ là sự phong phú của những bộ sưu tập hay vẻ đẹp của các công trình kiến trúc, mà còn là nhận thức sâu sắc hơn về sự đa dạng trong đời sống văn hóa dân tộc."
          },
          {
            "vi": "Mỗi cộng đồng đều có tiếng nói, phong tục, tập quán và cách thức tổ chức cuộc sống riêng. Dù có những khác biệt về điều kiện sinh sống hay quan niệm văn hóa, các dân tộc vẫn cùng góp phần tạo nên diện mạo phong phú của đất nước Việt Nam.",
            "en": "Mỗi cộng đồng đều có tiếng nói, phong tục, tập quán và cách thức tổ chức cuộc sống riêng. Dù có những khác biệt về điều kiện sinh sống hay quan niệm văn hóa, các dân tộc vẫn cùng góp phần tạo nên diện mạo phong phú của đất nước Việt Nam."
          },
          {
            "vi": "Trong bối cảnh đời sống hiện đại có nhiều thay đổi, việc bảo tồn và phát huy những giá trị truyền thống càng trở nên cần thiết. Bảo tàng không chỉ lưu giữ những dấu tích của quá khứ mà còn tạo điều kiện để công chúng tiếp cận, tìm hiểu và tiếp nối những giá trị ấy thông qua các hoạt động nghiên cứu, trưng bày và trải nghiệm.",
            "en": "Trong bối cảnh đời sống hiện đại có nhiều thay đổi, việc bảo tồn và phát huy những giá trị truyền thống càng trở nên cần thiết. Bảo tàng không chỉ lưu giữ những dấu tích của quá khứ mà còn tạo điều kiện để công chúng tiếp cận, tìm hiểu và tiếp nối những giá trị ấy thông qua các hoạt động nghiên cứu, trưng bày và trải nghiệm."
          },
          {
            "vi": "Đối với người trẻ, đây là một không gian học hỏi giàu ý nghĩa, nơi mỗi chuyến tham quan có thể mở ra những góc nhìn mới về lịch sử, con người và văn hóa. Bởi đôi khi, để hiểu hơn về một cộng đồng, chúng ta không chỉ cần đọc về họ mà còn cần quan sát những gì họ tạo ra, cách họ sinh sống và những giá trị họ đã gìn giữ.",
            "en": "Đối với người trẻ, đây là một không gian học hỏi giàu ý nghĩa, nơi mỗi chuyến tham quan có thể mở ra những góc nhìn mới về lịch sử, con người và văn hóa. Bởi đôi khi, để hiểu hơn về một cộng đồng, chúng ta không chỉ cần đọc về họ mà còn cần quan sát những gì họ tạo ra, cách họ sinh sống và những giá trị họ đã gìn giữ."
          },
          {
            "vi": "Bảo tàng Dân tộc học Việt Nam vì thế không đơn thuần là điểm đến tham quan, mà còn là nơi những câu chuyện văn hóa tiếp tục được kể, góp phần kết nối quá khứ với hiện tại và lan tỏa sự trân trọng đối với bản sắc của các dân tộc.",
            "en": "Bảo tàng Dân tộc học Việt Nam vì thế không đơn thuần là điểm đến tham quan, mà còn là nơi những câu chuyện văn hóa tiếp tục được kể, góp phần kết nối quá khứ với hiện tại và lan tỏa sự trân trọng đối với bản sắc của các dân tộc."
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Thời lượng gợi ý: Khoảng 2 - 3 giờ để tham quan các khu trưng bày chính và trải nghiệm không gian ngoài trời.",
        "en": "Thời lượng gợi ý: Khoảng 2 - 3 giờ để tham quan các khu trưng bày chính và trải nghiệm không gian ngoài trời."
      },
      {
        "vi": "Gợi ý tham quan: Nên bắt đầu từ tòa Trống Đồng để tìm hiểu văn hóa 54 dân tộc Việt Nam, tiếp tục khám phá Vườn Kiến trúc và kết thúc tại tòa Cánh Diều. Nếu có thời gian, du khách có thể tìm hiểu thêm lịch tổ chức các hoạt động trình diễn văn hóa và trải nghiệm tại bảo tàng.",
        "en": "Gợi ý tham quan: Nên bắt đầu từ tòa Trống Đồng để tìm hiểu văn hóa 54 dân tộc Việt Nam, tiếp tục khám phá Vườn Kiến trúc và kết thúc tại tòa Cánh Diều. Nếu có thời gian, du khách có thể tìm hiểu thêm lịch tổ chức các hoạt động trình diễn văn hóa và trải nghiệm tại bảo tàng."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Cầu Giấy",
      "Lịch sử",
      "Văn hoá Hà Nội"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924695007,
    "views": 68900,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20D%C3%A2n%20t%E1%BB%99c%20h%E1%BB%8Dc%20Vi%E1%BB%87t%20Nam%20Nguy%E1%BB%85n%20V%C4%83n%20Huy%C3%AAn%20C%E1%BA%A7u%20Gi%E1%BA%A5y"
  },
  {
    "id": "bao-tang-lich-su-quan-su",
    "slug": "bao-tang-lich-su-quan-su",
    "title": {
      "vi": "Bảo tàng Lịch sử Quân sự Việt Nam - Nơi lưu giữ những dấu ấn hào hùng của dân tộc",
      "en": "Vietnam Military History Museum – Preserving Heroic Milestones"
    },
    "excerpt": {
      "vi": "Trải qua hàng nghìn năm dựng nước và giữ nước, lịch sử dân tộc Việt Nam được ghi dấu qua những cuộc đấu tranh kiên cường và khát vọng độc lập, tự do. Tại Bảo tàng Lịch sử Quân sự Việt Nam, hành trình ấy được tái hiện qua hệ thống hiện vật, hình ảnh và tư liệu,",
      "en": "Trải qua hàng nghìn năm dựng nước và giữ nước, lịch sử dân tộc Việt Nam được ghi dấu qua những cuộc đấu tranh kiên cường và khát vọng độc lập, tự do. Tại Bảo tàng Lịch sử Quân sự Việt Nam, hành trình ấy được tái hiện qua hệ thống hiện vật, hình ảnh và tư liệu,"
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Người lớn 40.000đ; HS-SV (16–dưới 18 tuổi) 20.000đ; trẻ dưới 16 tuổi miễn phí",
      "en": "Adults 40,000 VND; Students 20,000 VND; Under 16: Free"
    },
    "district": "Nam Từ Liêm",
    "address": "Km 6+500 Đại lộ Thăng Long, phường Xuân Phương, Hà Nội",
    "openingHours": {
      "vi": "08:00–16:30 (T3, T4, T5, T7, CN). Đóng cửa Thứ Hai và Thứ Sáu.",
      "en": "8:00 AM – 4:30 PM (Tue, Wed, Thu, Sat, Sun). Closed Mon & Fri."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Địa chỉ: Km 6+500 Đại lộ Thăng Long, phường Xuân Phương, Hà Nội. Giờ mở cửa: 08:00 - 16:30 vào thứ Ba, thứ Tư, thứ Năm, thứ Bảy và Chủ nhật. Bảo tàng đóng cửa vào thứ Hai và thứ Sáu. Giá vé tham khảo: Người lớn: 40.000 đồng/người/lượt. Học sinh, sinh viên và người từ đủ 16 đến dưới 18 tuổi: 20.000 đồng/người/lượt. Trẻ ",
      "en": "Open to visitors year-round. Please verify opening days before visiting."
    },
    "heroImage": "assets/articles/doc-kixem70c0v1idsl.jpg",
    "gallery": [
      {
        "src": "assets/articles/doc-kixem70c0v1idsl.jpg",
        "caption": "Toàn cảnh Bảo tàng Lịch sử Quân sự Việt Nam tại Đại lộ Thăng Long, Hà Nội."
      },
      {
        "src": "assets/articles/doc-kixn8npm07h49mr.jpg",
        "caption": "Hình ảnh chiếc xe tăng T-54B"
      },
      {
        "src": "assets/articles/doc-kix21eqsditnoaj.jpg",
        "caption": "Máy bay MIG-21 số hiệu 4324"
      },
      {
        "src": "assets/articles/doc-kixygcurmh5zu45.jpg",
        "caption": "Toàn cảnh khu trưng bày các phương tiện, khí tài quân sự ngoài trời."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Giới thiệu"
        },
        "body": [
          {
            "vi": "*Trải qua hàng nghìn năm dựng nước và giữ nước, lịch sử dân tộc Việt Nam được ghi dấu qua những cuộc đấu tranh kiên cường và khát vọng độc lập, tự do. Tại Bảo tàng Lịch sử Quân sự Việt Nam, hành trình ấy được tái hiện qua hệ thống hiện vật, hình ảnh và tư liệu, góp phần đưa công chúng đến gần hơn với những dấu mốc quan trọng trong lịch sử dân tộc.*",
            "en": "*Trải qua hàng nghìn năm dựng nước và giữ nước, lịch sử dân tộc Việt Nam được ghi dấu qua những cuộc đấu tranh kiên cường và khát vọng độc lập, tự do. Tại Bảo tàng Lịch sử Quân sự Việt Nam, hành trình ấy được tái hiện qua hệ thống hiện vật, hình ảnh và tư liệu, góp phần đưa công chúng đến gần hơn với những dấu mốc quan trọng trong lịch sử dân tộc.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Công trình văn hóa mang dấu ấn lịch sử quân sự",
          "en": "Công trình văn hóa mang dấu ấn lịch sử quân sự"
        },
        "body": [
          {
            "vi": "Tọa lạc tại Đại lộ Thăng Long, phường Xuân Phương, Hà Nội, Bảo tàng Lịch sử Quân sự Việt Nam là nơi nghiên cứu, sưu tầm, bảo quản và giới thiệu các di sản văn hóa quân sự của dân tộc.",
            "en": "Tọa lạc tại Đại lộ Thăng Long, phường Xuân Phương, Hà Nội, Bảo tàng Lịch sử Quân sự Việt Nam là nơi nghiên cứu, sưu tầm, bảo quản và giới thiệu các di sản văn hóa quân sự của dân tộc."
          },
          {
            "vi": "Tiền thân là Ban Xây dựng Bảo tàng Quân đội với 13 cán bộ ban đầu, thành lập ngày 17/7/1956 và chính thức mở cửa đón khách ngày 22/12/1959. Đến ngày 4/12/2002, đơn vị được đổi tên thành Bảo tàng Lịch sử Quân sự Việt Nam. Sau quá trình xây dựng cơ sở mới từ năm 2019, bảo tàng chính thức mở cửa tại địa điểm hiện nay vào ngày 1/11/2024.",
            "en": "Tiền thân là Ban Xây dựng Bảo tàng Quân đội với 13 cán bộ ban đầu, thành lập ngày 17/7/1956 và chính thức mở cửa đón khách ngày 22/12/1959. Đến ngày 4/12/2002, đơn vị được đổi tên thành Bảo tàng Lịch sử Quân sự Việt Nam. Sau quá trình xây dựng cơ sở mới từ năm 2019, bảo tàng chính thức mở cửa tại địa điểm hiện nay vào ngày 1/11/2024."
          },
          {
            "vi": "Công trình gây ấn tượng với tòa nhà chính hình cánh cung và hệ thống cột nghiêng độc đáo. Phía trước là Tháp Chiến thắng cao 45m, được tạo hình từ những ngôi sao năm cánh xếp chồng lên nhau, tượng trưng cho dấu mốc lịch sử năm 1945.",
            "en": "Công trình gây ấn tượng với tòa nhà chính hình cánh cung và hệ thống cột nghiêng độc đáo. Phía trước là Tháp Chiến thắng cao 45m, được tạo hình từ những ngôi sao năm cánh xếp chồng lên nhau, tượng trưng cho dấu mốc lịch sử năm 1945."
          },
          {
            "vi": "Không gian bảo tàng gồm khu trưng bày trong nhà và ngoài trời, kết hợp phương pháp giới thiệu hiện vật truyền thống với công nghệ trình chiếu, tương tác hiện đại.",
            "en": "Không gian bảo tàng gồm khu trưng bày trong nhà và ngoài trời, kết hợp phương pháp giới thiệu hiện vật truyền thống với công nghệ trình chiếu, tương tác hiện đại."
          }
        ]
      },
      {
        "heading": {
          "vi": "Dòng chảy lịch sử quân sự Việt Nam qua sáu chủ đề",
          "en": "Dòng chảy lịch sử quân sự Việt Nam qua sáu chủ đề"
        },
        "body": [
          {
            "vi": "Hệ thống trưng bày trong nhà được tổ chức theo sáu chủ đề, phản ánh tiến trình đấu tranh bảo vệ độc lập và xây dựng đất nước của dân tộc Việt Nam.",
            "en": "Hệ thống trưng bày trong nhà được tổ chức theo sáu chủ đề, phản ánh tiến trình đấu tranh bảo vệ độc lập và xây dựng đất nước của dân tộc Việt Nam."
          },
          {
            "vi": "Mở đầu là chủ đề “Buổi đầu dựng nước và giữ nước” (700 TCN - 938), giới thiệu thời kỳ Hùng Vương, An Dương Vương và những cuộc đấu tranh chống ách đô hộ phương Bắc, tiêu biểu là chiến thắng Bạch Đằng năm 938.",
            "en": "Mở đầu là chủ đề “Buổi đầu dựng nước và giữ nước” (700 TCN - 938), giới thiệu thời kỳ Hùng Vương, An Dương Vương và những cuộc đấu tranh chống ách đô hộ phương Bắc, tiêu biểu là chiến thắng Bạch Đằng năm 938."
          },
          {
            "vi": "Tiếp đó, chủ đề “Bảo vệ độc lập dân tộc” (939 - 1858) tái hiện các cuộc kháng chiến chống ngoại xâm dưới thời phong kiến, gắn với những triều đại Đinh, Lý, Trần, Lê và Nguyễn.",
            "en": "Tiếp đó, chủ đề “Bảo vệ độc lập dân tộc” (939 - 1858) tái hiện các cuộc kháng chiến chống ngoại xâm dưới thời phong kiến, gắn với những triều đại Đinh, Lý, Trần, Lê và Nguyễn."
          },
          {
            "vi": "Chủ đề “Chống thực dân Pháp giành độc lập dân tộc” (1858 - 1945) giới thiệu quá trình thực dân Pháp xâm lược Việt Nam, các phong trào yêu nước và hành trình đấu tranh giành độc lập.",
            "en": "Chủ đề “Chống thực dân Pháp giành độc lập dân tộc” (1858 - 1945) giới thiệu quá trình thực dân Pháp xâm lược Việt Nam, các phong trào yêu nước và hành trình đấu tranh giành độc lập."
          },
          {
            "vi": "Ba chủ đề còn lại tập trung vào lịch sử hiện đại: “Kháng chiến chống thực dân Pháp” (1945 - 1954), với dấu mốc chiến thắng Điện Biên Phủ; “Cuộc kháng chiến chống Mỹ” (1954 - 1975), gắn với Đại thắng mùa Xuân năm 1975; và “Xây dựng và bảo vệ đất nước” (từ năm 1975 đến nay), phản ánh nhiệm vụ bảo vệ chủ quyền, xây dựng nền quốc phòng toàn dân trong thời kỳ hòa bình.",
            "en": "Ba chủ đề còn lại tập trung vào lịch sử hiện đại: “Kháng chiến chống thực dân Pháp” (1945 - 1954), với dấu mốc chiến thắng Điện Biên Phủ; “Cuộc kháng chiến chống Mỹ” (1954 - 1975), gắn với Đại thắng mùa Xuân năm 1975; và “Xây dựng và bảo vệ đất nước” (từ năm 1975 đến nay), phản ánh nhiệm vụ bảo vệ chủ quyền, xây dựng nền quốc phòng toàn dân trong thời kỳ hòa bình."
          },
          {
            "vi": "Thông qua hệ thống hiện vật, hình ảnh và tư liệu, sáu chủ đề giúp người xem hình dung những bước ngoặt quan trọng trong lịch sử quân sự Việt Nam.",
            "en": "Thông qua hệ thống hiện vật, hình ảnh và tư liệu, sáu chủ đề giúp người xem hình dung những bước ngoặt quan trọng trong lịch sử quân sự Việt Nam."
          },
          {
            "vi": "*Không gian trưng bày trong nhà với hệ thống hiện vật và tư liệu lịch sử.*",
            "en": "*Không gian trưng bày trong nhà với hệ thống hiện vật và tư liệu lịch sử.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Những bảo vật quốc gia mang dấu ấn lịch sử",
          "en": "Những bảo vật quốc gia mang dấu ấn lịch sử"
        },
        "body": [
          {
            "vi": "Bảo tàng hiện lưu giữ bốn bảo vật quốc gia gắn với những dấu mốc quan trọng trong lịch sử quân sự Việt Nam.",
            "en": "Bảo tàng hiện lưu giữ bốn bảo vật quốc gia gắn với những dấu mốc quan trọng trong lịch sử quân sự Việt Nam."
          },
          {
            "vi": "Nổi bật là xe tăng T-54B số hiệu 843, thuộc Đại đội 4, Tiểu đoàn 1, Lữ đoàn Tăng thiết giáp 203. Chiếc xe tham gia Chiến dịch Hồ Chí Minh và tiến vào Dinh Độc Lập ngày 30/4/1975, đánh dấu thời khắc giải phóng miền Nam, thống nhất đất nước.",
            "en": "Nổi bật là xe tăng T-54B số hiệu 843, thuộc Đại đội 4, Tiểu đoàn 1, Lữ đoàn Tăng thiết giáp 203. Chiếc xe tham gia Chiến dịch Hồ Chí Minh và tiến vào Dinh Độc Lập ngày 30/4/1975, đánh dấu thời khắc giải phóng miền Nam, thống nhất đất nước."
          },
          {
            "vi": "Hai bảo vật khác là máy bay MiG-21 số hiệu 4324 và 5121, gắn với những chiến công của Không quân nhân dân Việt Nam trong kháng chiến chống Mỹ. Trong đó, MiG-21 số hiệu 4324 từng xuất kích 69 lần và bắn rơi 14 máy bay Mỹ; MiG-21 số hiệu 5121 gắn với chiến công của phi công Phạm Tuân khi bắn hạ máy bay B-52 tháng 12/1972.",
            "en": "Hai bảo vật khác là máy bay MiG-21 số hiệu 4324 và 5121, gắn với những chiến công của Không quân nhân dân Việt Nam trong kháng chiến chống Mỹ. Trong đó, MiG-21 số hiệu 4324 từng xuất kích 69 lần và bắn rơi 14 máy bay Mỹ; MiG-21 số hiệu 5121 gắn với chiến công của phi công Phạm Tuân khi bắn hạ máy bay B-52 tháng 12/1972."
          },
          {
            "vi": "Bảo vật còn lại là Bản đồ Quyết tâm Chiến dịch Hồ Chí Minh, lưu giữ những nội dung quan trọng trong quá trình chuẩn bị và chỉ đạo chiến dịch mùa Xuân năm 1975.",
            "en": "Bảo vật còn lại là Bản đồ Quyết tâm Chiến dịch Hồ Chí Minh, lưu giữ những nội dung quan trọng trong quá trình chuẩn bị và chỉ đạo chiến dịch mùa Xuân năm 1975."
          },
          {
            "vi": "Mỗi hiện vật là một chứng tích lịch sử, giúp người xem hiểu thêm về những con người, sự kiện và quyết định quan trọng trong hành trình bảo vệ Tổ quốc.",
            "en": "Mỗi hiện vật là một chứng tích lịch sử, giúp người xem hiểu thêm về những con người, sự kiện và quyết định quan trọng trong hành trình bảo vệ Tổ quốc."
          },
          {
            "vi": "![Hình ảnh chiếc xe tăng T-54B](assets/articles/doc-kixn8npm07h49mr.jpg)",
            "en": "![Hình ảnh chiếc xe tăng T-54B](assets/articles/doc-kixn8npm07h49mr.jpg)"
          },
          {
            "vi": "![Máy bay MIG-21 số hiệu 4324](assets/articles/doc-kix21eqsditnoaj.jpg)",
            "en": "![Máy bay MIG-21 số hiệu 4324](assets/articles/doc-kix21eqsditnoaj.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Không gian ngoài trời - Những chứng tích của một thời chiến tranh",
          "en": "Không gian ngoài trời - Những chứng tích của một thời chiến tranh"
        },
        "body": [
          {
            "vi": "Khu trưng bày ngoài trời giới thiệu nhiều phương tiện và khí tài quân sự có kích thước lớn, được bố trí thành các khu vực riêng. Một bên là những vũ khí, trang bị do Quân đội và nhân dân Việt Nam sử dụng; bên còn lại trưng bày các phương tiện quân sự của quân đội Pháp và Mỹ từng được sử dụng trong chiến tranh tại Việt Nam.",
            "en": "Khu trưng bày ngoài trời giới thiệu nhiều phương tiện và khí tài quân sự có kích thước lớn, được bố trí thành các khu vực riêng. Một bên là những vũ khí, trang bị do Quân đội và nhân dân Việt Nam sử dụng; bên còn lại trưng bày các phương tiện quân sự của quân đội Pháp và Mỹ từng được sử dụng trong chiến tranh tại Việt Nam."
          },
          {
            "vi": "Du khách có thể trực tiếp quan sát nhiều loại máy bay, xe tăng, pháo và phương tiện quân sự. Đáng chú ý có pháo tự hành M-107 cỡ nòng 175mm, thường được gọi là “Vua chiến trường”, cùng các loại máy bay như A37, F-5E, CH-47 và C-130.",
            "en": "Du khách có thể trực tiếp quan sát nhiều loại máy bay, xe tăng, pháo và phương tiện quân sự. Đáng chú ý có pháo tự hành M-107 cỡ nòng 175mm, thường được gọi là “Vua chiến trường”, cùng các loại máy bay như A37, F-5E, CH-47 và C-130."
          },
          {
            "vi": "Việc trưng bày các khí tài trong không gian mở giúp người xem quan sát rõ hơn kích thước, kết cấu và đặc điểm của từng loại phương tiện, qua đó hình dung phần nào bối cảnh chiến tranh cũng như quá trình phát triển của lực lượng vũ trang Việt Nam.",
            "en": "Việc trưng bày các khí tài trong không gian mở giúp người xem quan sát rõ hơn kích thước, kết cấu và đặc điểm của từng loại phương tiện, qua đó hình dung phần nào bối cảnh chiến tranh cũng như quá trình phát triển của lực lượng vũ trang Việt Nam."
          },
          {
            "vi": "![Toàn cảnh khu trưng bày các phương tiện, khí tài quân sự ngoài trời.](assets/articles/doc-kixygcurmh5zu45.jpg)",
            "en": "![Toàn cảnh khu trưng bày các phương tiện, khí tài quân sự ngoài trời.](assets/articles/doc-kixygcurmh5zu45.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Khi lịch sử được tái hiện bằng công nghệ hiện đại",
          "en": "Khi lịch sử được tái hiện bằng công nghệ hiện đại"
        },
        "body": [
          {
            "vi": "Bên cạnh hiện vật gốc, bảo tàng còn ứng dụng nhiều công nghệ nhằm giúp việc tìm hiểu lịch sử trở nên trực quan hơn. Hệ thống sa bàn 3D mapping, thuyết minh tự động Audioguide, mã QR và màn hình tra cứu được kết hợp với hình ảnh, phim tư liệu và mô hình minh họa.",
            "en": "Bên cạnh hiện vật gốc, bảo tàng còn ứng dụng nhiều công nghệ nhằm giúp việc tìm hiểu lịch sử trở nên trực quan hơn. Hệ thống sa bàn 3D mapping, thuyết minh tự động Audioguide, mã QR và màn hình tra cứu được kết hợp với hình ảnh, phim tư liệu và mô hình minh họa."
          },
          {
            "vi": "Một số không gian tái hiện các chiến dịch tiêu biểu như Điện Biên Phủ năm 1954 hay Chiến dịch Hồ Chí Minh năm 1975. Những hình thức trình chiếu và hoạt cảnh theo tỷ lệ 1:1 giúp người xem hình dung rõ hơn về bối cảnh lịch sử.",
            "en": "Một số không gian tái hiện các chiến dịch tiêu biểu như Điện Biên Phủ năm 1954 hay Chiến dịch Hồ Chí Minh năm 1975. Những hình thức trình chiếu và hoạt cảnh theo tỷ lệ 1:1 giúp người xem hình dung rõ hơn về bối cảnh lịch sử."
          },
          {
            "vi": "Sự kết hợp giữa hiện vật truyền thống và công nghệ hiện đại góp phần đổi mới cách giới thiệu lịch sử, tạo trải nghiệm tham quan sinh động và phù hợp với nhiều đối tượng công chúng.",
            "en": "Sự kết hợp giữa hiện vật truyền thống và công nghệ hiện đại góp phần đổi mới cách giới thiệu lịch sử, tạo trải nghiệm tham quan sinh động và phù hợp với nhiều đối tượng công chúng."
          }
        ]
      },
      {
        "heading": {
          "vi": "Nơi lịch sử tiếp tục được trao truyền qua các thế hệ",
          "en": "Nơi lịch sử tiếp tục được trao truyền qua các thế hệ"
        },
        "body": [
          {
            "vi": "Không chỉ lưu giữ những hiện vật và tư liệu quý, Bảo tàng Lịch sử Quân sự Việt Nam còn là không gian giáo dục truyền thống, giúp công chúng hiểu hơn về những hy sinh và đóng góp của các thế hệ cha ông trong sự nghiệp bảo vệ Tổ quốc.",
            "en": "Không chỉ lưu giữ những hiện vật và tư liệu quý, Bảo tàng Lịch sử Quân sự Việt Nam còn là không gian giáo dục truyền thống, giúp công chúng hiểu hơn về những hy sinh và đóng góp của các thế hệ cha ông trong sự nghiệp bảo vệ Tổ quốc."
          },
          {
            "vi": "Đối với thế hệ trẻ, việc trực tiếp quan sát các hiện vật lịch sử giúp kiến thức trong sách vở trở nên gần gũi và dễ hình dung hơn. Qua mỗi chuyến tham quan, người xem có thêm cơ hội tìm hiểu quá khứ, trân trọng giá trị của hòa bình và ý thức hơn về trách nhiệm gìn giữ những thành quả mà các thế hệ đi trước đã vun đắp.",
            "en": "Đối với thế hệ trẻ, việc trực tiếp quan sát các hiện vật lịch sử giúp kiến thức trong sách vở trở nên gần gũi và dễ hình dung hơn. Qua mỗi chuyến tham quan, người xem có thêm cơ hội tìm hiểu quá khứ, trân trọng giá trị của hòa bình và ý thức hơn về trách nhiệm gìn giữ những thành quả mà các thế hệ đi trước đã vun đắp."
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Thời lượng gợi ý: Khoảng 2 - 3 giờ để tham quan khu trưng bày trong nhà và ngoài trời.",
        "en": "Thời lượng gợi ý: Khoảng 2 - 3 giờ để tham quan khu trưng bày trong nhà và ngoài trời."
      },
      {
        "vi": "Gợi ý tham quan: Nên bắt đầu từ hệ thống trưng bày trong nhà để theo dõi tiến trình lịch sử, sau đó khám phá khu vực bảo vật quốc gia và các khí tài ngoài trời. Du khách nên kiểm tra lịch hoạt động trước chuyến đi vì khuôn viên bảo tàng khá rộng.",
        "en": "Gợi ý tham quan: Nên bắt đầu từ hệ thống trưng bày trong nhà để theo dõi tiến trình lịch sử, sau đó khám phá khu vực bảo vật quốc gia và các khí tài ngoài trời. Du khách nên kiểm tra lịch hoạt động trước chuyến đi vì khuôn viên bảo tàng khá rộng."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Nam Từ Liêm",
      "Lịch sử",
      "Văn hoá Hà Nội"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924696008,
    "views": 81500,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20L%E1%BB%8Bch%20s%E1%BB%AD%20Qu%C3%A2n%20s%E1%BB%B1%20Vi%E1%BB%87t%20Nam%20%C4%90%E1%BA%A1i%20l%E1%BB%99%20Th%C4%83ng%20Long%20Xu%C3%A2n%20Ph%C6%B0%C6%A1ng"
  },
  {
    "id": "bao-tang-phu-nu",
    "slug": "bao-tang-phu-nu",
    "title": {
      "vi": "Bảo tàng Phụ nữ Việt Nam - Những câu chuyện về người phụ nữ Việt qua dòng chảy lịch sử",
      "en": "Vietnamese Women’s Museum – Stories of Women Through History"
    },
    "excerpt": {
      "vi": "Giữa lòng Thủ đô, Bảo tàng Phụ nữ Việt Nam là nơi lưu giữ những câu chuyện về cuộc sống, vai trò và những đóng góp của người phụ nữ trong gia đình cũng như xã hội. Qua hàng nghìn hiện vật, hình ảnh và tư liệu, hành trình tham quan mở ra nhiều góc nhìn về đời s",
      "en": "Giữa lòng Thủ đô, Bảo tàng Phụ nữ Việt Nam là nơi lưu giữ những câu chuyện về cuộc sống, vai trò và những đóng góp của người phụ nữ trong gia đình cũng như xã hội. Qua hàng nghìn hiện vật, hình ảnh và tư liệu, hành trình tham quan mở ra nhiều góc nhìn về đời s"
    },
    "category": "bao-tang",
    "timeStatus": "mo-quanh-nam",
    "startDate": null,
    "endDate": null,
    "costType": "co-ban-ve",
    "priceNote": {
      "vi": "Người lớn 40.000đ; sinh viên 20.000đ; học sinh 10.000đ",
      "en": "Adults 40,000 VND; University students 20,000 VND; School pupils 10,000 VND"
    },
    "district": "Hoàn Kiếm",
    "address": "Số 36 phố Lý Thường Kiệt, phường Cửa Nam, Hoàn Kiếm, Hà Nội",
    "openingHours": {
      "vi": "08:00–17:00, tất cả các ngày trong tuần.",
      "en": "8:00 AM – 5:00 PM, open daily."
    },
    "dates": "Mở quanh năm",
    "schedule": {
      "vi": "Địa chỉ: Số 36 phố Lý Thường Kiệt, phường Cửa Nam, Hà Nội. Giờ mở cửa: 08:00 - 17:00, tất cả các ngày trong tuần. Giá vé tham khảo: Người lớn: 40.000 đồng/người/lượt. Sinh viên: 20.000 đồng/người/lượt. Học sinh: 10.000 đồng/người/lượt. Một số đối tượng được miễn, giảm vé theo quy định. Thời lượng gợi ý: Khoảng 1,5 - 2 ",
      "en": "Open to visitors year-round. Please verify opening days before visiting."
    },
    "heroImage": "assets/articles/doc-kixfg1ps8nd1xku.jpg",
    "gallery": [
      {
        "src": "assets/articles/doc-kixfg1ps8nd1xku.jpg",
        "caption": "Toàn cảnh Bảo tàng Phụ nữ Việt Nam trên phố Lý Thường Kiệt, Hà Nội."
      },
      {
        "src": "assets/articles/doc-kix5dqk99sthkcn.jpg",
        "caption": "Tượng Mẹ Việt Nam trưng bày tại Bảo tàng Phụ nữ Việt Nam."
      },
      {
        "src": "assets/articles/doc-kixrd1iycbd59xj.jpg",
        "caption": "Không gian trưng bày chủ đề Phụ nữ trong Gia đình."
      },
      {
        "src": "assets/articles/doc-kixflg5mbltahim.jpg",
        "caption": "Không gian trưng bày chủ đề Phụ nữ trong Lịch sử."
      },
      {
        "src": "assets/articles/doc-kixoxoo1bdba98a.jpg",
        "caption": "Hình ảnh những Bà mẹ Việt Nam Anh hùng được tôn vinh tại không gian tầng 3"
      },
      {
        "src": "assets/articles/doc-kixkr8vs7l2qeq2.jpg",
        "caption": "Các bộ trang phục truyền thống của phụ nữ Việt Nam được trưng bày tại tầng 4."
      },
      {
        "src": "assets/articles/doc-kixk77hckfszlyi.jpg",
        "caption": "Với kiến trúc độc đáo, ấn tượng, Bảo tàng là nơi lưu giữ và giới thiệu những tư liệu về quá trình cống hiến, hy sinh của phụ nữ Việt Nam qua các thời kỳ lịch sử."
      }
    ],
    "articleSections": [
      {
        "heading": {
          "vi": "Giới thiệu",
          "en": "Giới thiệu"
        },
        "body": [
          {
            "vi": "*Giữa lòng Thủ đô, Bảo tàng Phụ nữ Việt Nam là nơi lưu giữ những câu chuyện về cuộc sống, vai trò và những đóng góp của người phụ nữ trong gia đình cũng như xã hội. Qua hàng nghìn hiện vật, hình ảnh và tư liệu, hành trình tham quan mở ra nhiều góc nhìn về đời sống văn hóa, lịch sử và vẻ đẹp của phụ nữ Việt Nam qua các thế hệ.*",
            "en": "*Giữa lòng Thủ đô, Bảo tàng Phụ nữ Việt Nam là nơi lưu giữ những câu chuyện về cuộc sống, vai trò và những đóng góp của người phụ nữ trong gia đình cũng như xã hội. Qua hàng nghìn hiện vật, hình ảnh và tư liệu, hành trình tham quan mở ra nhiều góc nhìn về đời sống văn hóa, lịch sử và vẻ đẹp của phụ nữ Việt Nam qua các thế hệ.*"
          }
        ]
      },
      {
        "heading": {
          "vi": "Nơi lưu giữ những câu chuyện về phụ nữ Việt Nam",
          "en": "Nơi lưu giữ những câu chuyện về phụ nữ Việt Nam"
        },
        "body": [
          {
            "vi": "Tọa lạc tại số 36 phố Lý Thường Kiệt, Hà Nội, Bảo tàng Phụ nữ Việt Nam trực thuộc Hội Liên hiệp Phụ nữ Việt Nam. Được thành lập năm 1987 và khánh thành ngày 20/10/1995, bảo tàng có chức năng nghiên cứu, sưu tầm, lưu giữ và giới thiệu những di sản vật thể, phi vật thể gắn với lịch sử, văn hóa của phụ nữ Việt Nam.",
            "en": "Tọa lạc tại số 36 phố Lý Thường Kiệt, Hà Nội, Bảo tàng Phụ nữ Việt Nam trực thuộc Hội Liên hiệp Phụ nữ Việt Nam. Được thành lập năm 1987 và khánh thành ngày 20/10/1995, bảo tàng có chức năng nghiên cứu, sưu tầm, lưu giữ và giới thiệu những di sản vật thể, phi vật thể gắn với lịch sử, văn hóa của phụ nữ Việt Nam."
          },
          {
            "vi": "Hiện nay, bảo tàng sở hữu bộ sưu tập khoảng 25.000 tài liệu, hiện vật với nhiều chất liệu khác nhau như vải, kim loại, gỗ, giấy, gốm và da. Mỗi hiện vật không chỉ phản ánh một khía cạnh trong đời sống mà còn gắn với những câu chuyện về con người, phong tục và các giai đoạn lịch sử.",
            "en": "Hiện nay, bảo tàng sở hữu bộ sưu tập khoảng 25.000 tài liệu, hiện vật với nhiều chất liệu khác nhau như vải, kim loại, gỗ, giấy, gốm và da. Mỗi hiện vật không chỉ phản ánh một khía cạnh trong đời sống mà còn gắn với những câu chuyện về con người, phong tục và các giai đoạn lịch sử."
          },
          {
            "vi": "Không gian trưng bày thường xuyên được tổ chức tại các tầng 2, 3 và 4 của tòa nhà, gồm ba chủ đề: Phụ nữ trong Gia đình, Phụ nữ trong Lịch sử và Thời trang nữ. Cách sắp xếp này đưa người xem tiếp cận câu chuyện về phụ nữ từ đời sống riêng tư đến những đóng góp trong cộng đồng và xã hội.",
            "en": "Không gian trưng bày thường xuyên được tổ chức tại các tầng 2, 3 và 4 của tòa nhà, gồm ba chủ đề: Phụ nữ trong Gia đình, Phụ nữ trong Lịch sử và Thời trang nữ. Cách sắp xếp này đưa người xem tiếp cận câu chuyện về phụ nữ từ đời sống riêng tư đến những đóng góp trong cộng đồng và xã hội."
          },
          {
            "vi": "![Tượng Mẹ Việt Nam trưng bày tại Bảo tàng Phụ nữ Việt Nam.](assets/articles/doc-kix5dqk99sthkcn.jpg)",
            "en": "![Tượng Mẹ Việt Nam trưng bày tại Bảo tàng Phụ nữ Việt Nam.](assets/articles/doc-kix5dqk99sthkcn.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Phụ nữ trong Gia đình - Những nét văn hóa từ nhiều thế hệ",
          "en": "Phụ nữ trong Gia đình - Những nét văn hóa từ nhiều thế hệ"
        },
        "body": [
          {
            "vi": "Tại tầng 2, chủ đề “Phụ nữ trong Gia đình” giới thiệu những dấu mốc quan trọng trong cuộc đời người phụ nữ, từ khi sinh ra, trưởng thành, kết hôn đến khi làm mẹ. Các hiện vật, hình ảnh và tư liệu giúp người xem tìm hiểu những phong tục, tập quán gắn với đời sống gia đình của các cộng đồng dân tộc Việt Nam.",
            "en": "Tại tầng 2, chủ đề “Phụ nữ trong Gia đình” giới thiệu những dấu mốc quan trọng trong cuộc đời người phụ nữ, từ khi sinh ra, trưởng thành, kết hôn đến khi làm mẹ. Các hiện vật, hình ảnh và tư liệu giúp người xem tìm hiểu những phong tục, tập quán gắn với đời sống gia đình của các cộng đồng dân tộc Việt Nam."
          },
          {
            "vi": "Những vật dụng liên quan đến sinh nở, chăm sóc trẻ nhỏ, trang phục cưới hỏi hay nghi lễ gia đình cho thấy sự đa dạng trong quan niệm và nếp sống của mỗi cộng đồng. Đặc biệt, sự khác biệt giữa phong tục của các dân tộc theo chế độ phụ hệ và mẫu hệ cũng được giới thiệu, góp phần phản ánh vị trí của người phụ nữ trong từng môi trường văn hóa.",
            "en": "Những vật dụng liên quan đến sinh nở, chăm sóc trẻ nhỏ, trang phục cưới hỏi hay nghi lễ gia đình cho thấy sự đa dạng trong quan niệm và nếp sống của mỗi cộng đồng. Đặc biệt, sự khác biệt giữa phong tục của các dân tộc theo chế độ phụ hệ và mẫu hệ cũng được giới thiệu, góp phần phản ánh vị trí của người phụ nữ trong từng môi trường văn hóa."
          },
          {
            "vi": "Thông qua những câu chuyện gần gũi, không gian trưng bày giúp người xem hiểu thêm về vai trò của phụ nữ trong việc duy trì nếp nhà, gìn giữ phong tục và truyền lại các giá trị văn hóa qua nhiều thế hệ.",
            "en": "Thông qua những câu chuyện gần gũi, không gian trưng bày giúp người xem hiểu thêm về vai trò của phụ nữ trong việc duy trì nếp nhà, gìn giữ phong tục và truyền lại các giá trị văn hóa qua nhiều thế hệ."
          },
          {
            "vi": "![Không gian trưng bày chủ đề Phụ nữ trong Gia đình.](assets/articles/doc-kixrd1iycbd59xj.jpg)",
            "en": "![Không gian trưng bày chủ đề Phụ nữ trong Gia đình.](assets/articles/doc-kixrd1iycbd59xj.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Phụ nữ trong Lịch sử - Những đóng góp và hy sinh",
          "en": "Phụ nữ trong Lịch sử - Những đóng góp và hy sinh"
        },
        "body": [
          {
            "vi": "Tiếp nối hành trình tại tầng 3, chủ đề “Phụ nữ trong Lịch sử” tái hiện vai trò của phụ nữ Việt Nam trong các cuộc đấu tranh bảo vệ đất nước cũng như quá trình xây dựng xã hội. Những câu chuyện được kể qua hình ảnh, phim tư liệu và các kỷ vật gắn với cuộc đời của nhiều người phụ nữ.",
            "en": "Tiếp nối hành trình tại tầng 3, chủ đề “Phụ nữ trong Lịch sử” tái hiện vai trò của phụ nữ Việt Nam trong các cuộc đấu tranh bảo vệ đất nước cũng như quá trình xây dựng xã hội. Những câu chuyện được kể qua hình ảnh, phim tư liệu và các kỷ vật gắn với cuộc đời của nhiều người phụ nữ."
          },
          {
            "vi": "Từ những người mẹ, người vợ nơi hậu phương đến các nữ chiến sĩ trực tiếp tham gia chiến đấu, mỗi nhân vật đều góp phần tạo nên những dấu ấn riêng trong lịch sử dân tộc. Những lá thư, tấm ảnh cũ, vật dụng cá nhân hay kỷ vật thời chiến giúp người xem hình dung rõ hơn về hoàn cảnh sống, tinh thần và sự hy sinh của họ.",
            "en": "Từ những người mẹ, người vợ nơi hậu phương đến các nữ chiến sĩ trực tiếp tham gia chiến đấu, mỗi nhân vật đều góp phần tạo nên những dấu ấn riêng trong lịch sử dân tộc. Những lá thư, tấm ảnh cũ, vật dụng cá nhân hay kỷ vật thời chiến giúp người xem hình dung rõ hơn về hoàn cảnh sống, tinh thần và sự hy sinh của họ."
          },
          {
            "vi": "Không chỉ tập trung vào những nhân vật nổi tiếng, cách trưng bày còn chú ý đến câu chuyện của những người phụ nữ bình dị. Qua đó, lịch sử được tiếp cận từ góc nhìn đời thường, làm nổi bật những đóng góp đôi khi ít được nhắc đến nhưng có ý nghĩa quan trọng đối với gia đình và đất nước.",
            "en": "Không chỉ tập trung vào những nhân vật nổi tiếng, cách trưng bày còn chú ý đến câu chuyện của những người phụ nữ bình dị. Qua đó, lịch sử được tiếp cận từ góc nhìn đời thường, làm nổi bật những đóng góp đôi khi ít được nhắc đến nhưng có ý nghĩa quan trọng đối với gia đình và đất nước."
          },
          {
            "vi": "![Không gian trưng bày chủ đề Phụ nữ trong Lịch sử.](assets/articles/doc-kixflg5mbltahim.jpg)",
            "en": "![Không gian trưng bày chủ đề Phụ nữ trong Lịch sử.](assets/articles/doc-kixflg5mbltahim.jpg)"
          },
          {
            "vi": "![Hình ảnh những Bà mẹ Việt Nam Anh hùng được tôn vinh tại không gian tầng 3](assets/articles/doc-kixoxoo1bdba98a.jpg)",
            "en": "![Hình ảnh những Bà mẹ Việt Nam Anh hùng được tôn vinh tại không gian tầng 3](assets/articles/doc-kixoxoo1bdba98a.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Thời trang nữ - Sắc màu văn hóa qua trang phục các dân tộc",
          "en": "Thời trang nữ - Sắc màu văn hóa qua trang phục các dân tộc"
        },
        "body": [
          {
            "vi": "Tầng 4 là không gian trưng bày chủ đề “Thời trang nữ”, giới thiệu sự đa dạng trong trang phục, trang sức và kỹ thuật làm đẹp của phụ nữ Việt Nam qua các thời kỳ.",
            "en": "Tầng 4 là không gian trưng bày chủ đề “Thời trang nữ”, giới thiệu sự đa dạng trong trang phục, trang sức và kỹ thuật làm đẹp của phụ nữ Việt Nam qua các thời kỳ."
          },
          {
            "vi": "Những bộ trang phục truyền thống của các dân tộc được giới thiệu cùng hoa văn, chất liệu và kỹ thuật thủ công đặc trưng. Từ kỹ thuật dệt, thêu đến nhuộm vải, mỗi sản phẩm đều thể hiện sự khéo léo và khả năng sáng tạo của người phụ nữ trong đời sống lao động.",
            "en": "Những bộ trang phục truyền thống của các dân tộc được giới thiệu cùng hoa văn, chất liệu và kỹ thuật thủ công đặc trưng. Từ kỹ thuật dệt, thêu đến nhuộm vải, mỗi sản phẩm đều thể hiện sự khéo léo và khả năng sáng tạo của người phụ nữ trong đời sống lao động."
          },
          {
            "vi": "Bên cạnh trang phục của các dân tộc, không gian còn giới thiệu sự thay đổi của áo dài qua từng giai đoạn cùng một số tập tục làm đẹp truyền thống như nhuộm răng đen, vấn khăn và sử dụng đồ trang sức. Qua đó, người xem có thể nhận thấy sự biến đổi của quan niệm thẩm mỹ cũng như cách phụ nữ thể hiện bản sắc văn hóa qua trang phục.",
            "en": "Bên cạnh trang phục của các dân tộc, không gian còn giới thiệu sự thay đổi của áo dài qua từng giai đoạn cùng một số tập tục làm đẹp truyền thống như nhuộm răng đen, vấn khăn và sử dụng đồ trang sức. Qua đó, người xem có thể nhận thấy sự biến đổi của quan niệm thẩm mỹ cũng như cách phụ nữ thể hiện bản sắc văn hóa qua trang phục."
          },
          {
            "vi": "![Các bộ trang phục truyền thống của phụ nữ Việt Nam được trưng bày tại tầng 4.](assets/articles/doc-kixkr8vs7l2qeq2.jpg)",
            "en": "![Các bộ trang phục truyền thống của phụ nữ Việt Nam được trưng bày tại tầng 4.](assets/articles/doc-kixkr8vs7l2qeq2.jpg)"
          }
        ]
      },
      {
        "heading": {
          "vi": "Những câu chuyện đời thường tạo nên sức hấp dẫn",
          "en": "Những câu chuyện đời thường tạo nên sức hấp dẫn"
        },
        "body": [
          {
            "vi": "Bên cạnh hệ thống trưng bày thường xuyên, Bảo tàng Phụ nữ Việt Nam còn tổ chức nhiều triển lãm chuyên đề nhằm giới thiệu những khía cạnh khác nhau trong cuộc sống của phụ nữ. Các chủ đề được lựa chọn đa dạng, từ lao động, sinh hoạt thường ngày đến những vấn đề xã hội và sự thay đổi trong vai trò của phụ nữ hiện đại.",
            "en": "Bên cạnh hệ thống trưng bày thường xuyên, Bảo tàng Phụ nữ Việt Nam còn tổ chức nhiều triển lãm chuyên đề nhằm giới thiệu những khía cạnh khác nhau trong cuộc sống của phụ nữ. Các chủ đề được lựa chọn đa dạng, từ lao động, sinh hoạt thường ngày đến những vấn đề xã hội và sự thay đổi trong vai trò của phụ nữ hiện đại."
          },
          {
            "vi": "Một trong những triển lãm từng tạo được sự chú ý là “Gánh hàng rong”, kể về những người phụ nữ từ các vùng quê lên Hà Nội mưu sinh bằng công việc bán hàng rong. Thông qua hình ảnh, tư liệu và những câu chuyện cá nhân, triển lãm khắc họa sự vất vả, nghị lực và những đóng góp thầm lặng của họ trong đời sống đô thị.",
            "en": "Một trong những triển lãm từng tạo được sự chú ý là “Gánh hàng rong”, kể về những người phụ nữ từ các vùng quê lên Hà Nội mưu sinh bằng công việc bán hàng rong. Thông qua hình ảnh, tư liệu và những câu chuyện cá nhân, triển lãm khắc họa sự vất vả, nghị lực và những đóng góp thầm lặng của họ trong đời sống đô thị."
          },
          {
            "vi": "Ngoài ra, bảo tàng còn ứng dụng hệ thống thuyết minh tự động, giúp khách tham quan tiếp cận nội dung trưng bày thông qua những câu chuyện được giới thiệu bằng nhiều ngôn ngữ. Các hoạt động triển lãm và giao lưu văn hóa cũng góp phần đưa những câu chuyện về phụ nữ đến gần hơn với công chúng trong nước và quốc tế.",
            "en": "Ngoài ra, bảo tàng còn ứng dụng hệ thống thuyết minh tự động, giúp khách tham quan tiếp cận nội dung trưng bày thông qua những câu chuyện được giới thiệu bằng nhiều ngôn ngữ. Các hoạt động triển lãm và giao lưu văn hóa cũng góp phần đưa những câu chuyện về phụ nữ đến gần hơn với công chúng trong nước và quốc tế."
          }
        ]
      },
      {
        "heading": {
          "vi": "Không gian kết nối quá khứ và hiện tại",
          "en": "Không gian kết nối quá khứ và hiện tại"
        },
        "body": [
          {
            "vi": "Qua ba chủ đề trưng bày chính cùng những triển lãm chuyên đề, Bảo tàng Phụ nữ Việt Nam mang đến góc nhìn đa chiều về cuộc sống và vị thế của người phụ nữ trong gia đình, cộng đồng và xã hội. Những hiện vật tưởng chừng bình dị như bộ trang phục, chiếc nón, lá thư hay vật dụng sinh hoạt đều có thể trở thành dấu mốc lưu giữ ký ức của một cá nhân và một thời kỳ.",
            "en": "Qua ba chủ đề trưng bày chính cùng những triển lãm chuyên đề, Bảo tàng Phụ nữ Việt Nam mang đến góc nhìn đa chiều về cuộc sống và vị thế của người phụ nữ trong gia đình, cộng đồng và xã hội. Những hiện vật tưởng chừng bình dị như bộ trang phục, chiếc nón, lá thư hay vật dụng sinh hoạt đều có thể trở thành dấu mốc lưu giữ ký ức của một cá nhân và một thời kỳ."
          },
          {
            "vi": "Không chỉ là nơi bảo tồn di sản, bảo tàng còn góp phần tôn vinh những đóng góp của phụ nữ Việt Nam, đồng thời tạo cơ hội để các thế hệ tìm hiểu, trân trọng những giá trị văn hóa và lịch sử được gìn giữ qua thời gian.",
            "en": "Không chỉ là nơi bảo tồn di sản, bảo tàng còn góp phần tôn vinh những đóng góp của phụ nữ Việt Nam, đồng thời tạo cơ hội để các thế hệ tìm hiểu, trân trọng những giá trị văn hóa và lịch sử được gìn giữ qua thời gian."
          },
          {
            "vi": "![Với kiến trúc độc đáo, ấn tượng, Bảo tàng là nơi lưu giữ và giới thiệu những tư liệu về quá trình cống hiến, hy sinh của phụ nữ Việt Nam qua các thời kỳ lịch sử.](assets/articles/doc-kixk77hckfszlyi.jpg)",
            "en": "![Với kiến trúc độc đáo, ấn tượng, Bảo tàng là nơi lưu giữ và giới thiệu những tư liệu về quá trình cống hiến, hy sinh của phụ nữ Việt Nam qua các thời kỳ lịch sử.](assets/articles/doc-kixk77hckfszlyi.jpg)"
          }
        ]
      }
    ],
    "visitorTips": [
      {
        "vi": "Thời lượng gợi ý: Khoảng 1,5 - 2 giờ để tham quan các không gian trưng bày chính.",
        "en": "Thời lượng gợi ý: Khoảng 1,5 - 2 giờ để tham quan các không gian trưng bày chính."
      },
      {
        "vi": "Gợi ý tham quan: Nên bắt đầu từ tầng 2, tiếp tục lên tầng 3 và tầng 4 để theo dõi ba chủ đề theo trình tự. Du khách có thể sử dụng dịch vụ thuyết minh tự động để tìm hiểu kỹ hơn về các hiện vật và câu chuyện được giới thiệu.",
        "en": "Gợi ý tham quan: Nên bắt đầu từ tầng 2, tiếp tục lên tầng 3 và tầng 4 để theo dõi ba chủ đề theo trình tự. Du khách có thể sử dụng dịch vụ thuyết minh tự động để tìm hiểu kỹ hơn về các hiện vật và câu chuyện được giới thiệu."
      }
    ],
    "tags": [
      "Bảo tàng",
      "Hoàn Kiếm",
      "Lịch sử",
      "Văn hoá Hà Nội"
    ],
    "author": "Chấm Toạ Độ",
    "updatedAt": "22/12/2026",
    "createdAt": 1797924697011,
    "views": 64200,
    "featured": false,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20Ph%E1%BB%A5%20n%E1%BB%AF%20Vi%E1%BB%87t%20Nam%2036%20L%C3%BD%20Th%C6%B0%E1%BB%9Dng%20Ki%E1%BB%87t%20Ho%C3%A0n%20Ki%E1%BA%BFm%20H%C3%A0%20N%E1%BB%99i"
  }
];
