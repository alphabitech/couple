// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Couple About",
  module: "couple",
  doc_structure: [
    {
      node: "ca_hero",
      element: BANNER,
      data: {
        text: "Craftsmanship Built On Trust",
        class: "bg-black/20 min-h-[50vh] py-12 md:py-20 px-4 md:px-8",
        background_image: [
          {
            name: "carpenter.jpg",
            type: "image",
            src: "https://images.unsplash.com/photo-1779031242515-205111711b23?auto=format&fit=crop&w=2000&q=80",
          },
        ],
        background_color: "{\"r\":0,\"g\":0,\"b\":0,\"a\":0.45}",
        background_blend_mode: "Multiply",
        full_height: 0,
      },
      elements: [
        {
          node: "ca_hero_inner",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#3B2416]/55 backdrop-blur-sm border border-white/20 shadow-xl text-white [&_p]:!text-[#FAF6F0] [&_p]:!text-center w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center",
          },
          elements: [
            {
              node: "ca_hero_eye",
              element: HEADING,
              data: {
                text: "ABOUT COUPLE HARDWOOD FLOORS",
                class: "text-[#D9A86C] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                animation: "fade-down",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ca_hero_title",
              element: HEADING,
              data: {
                text: "Craftsmanship Built On Trust",
                class: "mb-4 font-bold !text-white text-center leading-tight",
                animation: "fade-up",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "ca_hero_intro",
              element: PARAGRAPH,
              data: {
                text: "At Couple Hardwood Floors, a great floor does more than complete a space — it defines how a home feels. Founded in 2015 in Lynn, MA, and now serving homeowners across Massachusetts, New Hampshire, Rhode Island, and Maine, we deliver premium hardwood flooring with precision, care, and lasting value.",
                class: "text-base md:text-lg max-w-3xl mx-auto mb-6",
                animation: "fade-up",
              },
            },
            {
              node: "ca_hero_btns",
              element: ROW,
              data: {
                class: "w-full max-w-lg mx-auto gap-4 justify-center",
                layout: "[50,50]",
                spacing: 2,
                animation: "fade-up",
              },
              elements: [
                {
                  node: "ca_hero_btns_c0",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "ca_hero_btns_b0",
                      element: LINK,
                      data: {
                        label: "Our Services",
                        to: "/services",
                        variant: "primary",
                        class: "inline-block w-full text-center bg-[#FAF6F0] !text-[#3B2416] hover:bg-white px-6 py-3 rounded-lg font-semibold transition-colors",
                      },
                    },
                  ],
                },
                {
                  node: "ca_hero_btns_c1",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "ca_hero_btns_b1",
                      element: LINK,
                      data: {
                        label: "Contact Us",
                        to: "/contact",
                        variant: "secondary",
                        class: "inline-block w-full text-center border border-[#FAF6F0] !text-[#FAF6F0] !bg-white/10 hover:!bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg font-semibold transition-colors",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ca_story",
      element: SECTION,
      data: { label: "Story", class: "py-16 px-4" },
      elements: [
        {
          node: "ca_story_row",
          element: ROW,
          data: { layout: "[55,45]", spacing: 4, class: "max-w-6xl mx-auto items-center" },
          elements: [
            {
              node: "ca_story_tcol",
              element: COL,
              data: {},
              elements: [
                {
                  node: "ca_story_tb",
                  element: TEXT_BLOCK,
                  data: {},
                  elements: [
                    {
                      node: "ca_story_eye",
                      element: HEADING,
                      data: {
                        text: "OUR STORY",
                        class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "ca_story_title",
                      element: HEADING,
                      data: {
                        text: "A Family Trade, Refined Floor By Floor",
                        class: "mb-4 font-bold",
                        level: "h2",
                        size: "display",
                      },
                    },
                    {
                      node: "ca_story_p1",
                      element: PARAGRAPH,
                      data: {
                        text: "Couple Hardwood Floors started in 2015 with a simple idea: homeowners across New England deserved a hardwood contractor who showed up on time, communicated clearly, and finished what they started — without the dust, mess, and stress.",
                        class: "text-muted-foreground text-lg mb-4",
                      },
                    },
                    {
                      node: "ca_story_p2",
                      element: PARAGRAPH,
                      data: {
                        text: "Eight years in the industry before launching gave our team the depth to handle the toughest jobs: gap-filled century-old brownstones in Boston, water-damaged colonials in Portsmouth, herringbone restorations in Providence, custom stains for new builds in Portland. We took the techniques we trusted and built a business around them.",
                        class: "text-muted-foreground text-lg mb-4",
                      },
                    },
                    {
                      node: "ca_story_p3",
                      element: PARAGRAPH,
                      data: {
                        text: "A decade in, our standards haven't changed: skilled hands, quality materials, dustless sanding, zero-VOC finishes, and clear pricing on every project. The floors we install today still look as good as the day they cured — and most new clients come from neighbors of the last one, whether they're in Massachusetts, New Hampshire, Rhode Island, or Maine.",
                        class: "text-muted-foreground text-lg mb-4",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ca_story_icol",
              element: COL,
              data: { animation: "fade-left" },
              elements: [
                {
                  node: "ca_story_img",
                  element: IMAGE,
                  data: {
                    class: "rounded-xl shadow-xl overflow-hidden",
                    aspect_ratio: "4:3",
                    background_image: [
                      {
                        name: "workshop.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1788296817269-8df0458ab799?auto=format&fit=crop&w=1200&q=80",
                      },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ca_stats",
      element: SECTION,
      data: { label: "Stats", class: "py-10 px-4 bg-secondary/25" },
      elements: [
        {
          node: "ca_stats_g_r0",
          element: ROW,
          data: { layout: "[25,25,25,25]", spacing: 3, class: "max-w-6xl mx-auto" },
          elements: [
            {
              node: "ca_stats_g_r0c0",
              element: COL,
              data: { animation: "fade-up", animation_delay: 0 },
              elements: [
                {
                  node: "ca_st0_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Years In Business",
                    class: "p-6 h-full text-center rounded-xl bg-card border border-border shadow-sm [&_p]:!text-center",
                  },
                  elements: [
                    {
                      node: "ca_st0_icon",
                      element: ICON,
                      data: { icon: "Calendar", class: "text-primary mx-auto mb-3 w-9 h-9" },
                    },
                    {
                      node: "ca_st0_num",
                      element: HEADING,
                      data: { text: "10+", class: "font-bold text-primary mb-1 text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ca_st0_lbl",
                      element: PARAGRAPH,
                      data: { text: "Years In Business", class: "text-muted-foreground text-sm uppercase tracking-wide mb-0" },
                    },
                  ],
                },
              ],
            },
            {
              node: "ca_stats_g_r0c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ca_st1_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Floors Completed",
                    class: "p-6 h-full text-center rounded-xl bg-card border border-border shadow-sm [&_p]:!text-center",
                  },
                  elements: [
                    {
                      node: "ca_st1_icon",
                      element: ICON,
                      data: { icon: "House", class: "text-primary mx-auto mb-3 w-9 h-9" },
                    },
                    {
                      node: "ca_st1_num",
                      element: HEADING,
                      data: { text: "500+", class: "font-bold text-primary mb-1 text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ca_st1_lbl",
                      element: PARAGRAPH,
                      data: { text: "Floors Completed", class: "text-muted-foreground text-sm uppercase tracking-wide mb-0" },
                    },
                  ],
                },
              ],
            },
            {
              node: "ca_stats_g_r0c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "ca_st2_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "MA Towns Served",
                    class: "p-6 h-full text-center rounded-xl bg-card border border-border shadow-sm [&_p]:!text-center",
                  },
                  elements: [
                    {
                      node: "ca_st2_icon",
                      element: ICON,
                      data: { icon: "MapPin", class: "text-primary mx-auto mb-3 w-9 h-9" },
                    },
                    {
                      node: "ca_st2_num",
                      element: HEADING,
                      data: { text: "30+", class: "font-bold text-primary mb-1 text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ca_st2_lbl",
                      element: PARAGRAPH,
                      data: { text: "MA Towns Served", class: "text-muted-foreground text-sm uppercase tracking-wide mb-0" },
                    },
                  ],
                },
              ],
            },
            {
              node: "ca_stats_g_r0c3",
              element: COL,
              data: { animation: "fade-up", animation_delay: 450 },
              elements: [
                {
                  node: "ca_st3_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Referral & Repeat",
                    class: "p-6 h-full text-center rounded-xl bg-card border border-border shadow-sm [&_p]:!text-center",
                  },
                  elements: [
                    {
                      node: "ca_st3_icon",
                      element: ICON,
                      data: { icon: "Users", class: "text-primary mx-auto mb-3 w-9 h-9" },
                    },
                    {
                      node: "ca_st3_num",
                      element: HEADING,
                      data: { text: "80%", class: "font-bold text-primary mb-1 text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ca_st3_lbl",
                      element: PARAGRAPH,
                      data: { text: "Referral & Repeat", class: "text-muted-foreground text-sm uppercase tracking-wide mb-0" },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ca_mvv",
      element: SECTION,
      data: { label: "MVV", class: "py-16 px-4" },
      elements: [
        {
          node: "ca_mvv_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ca_mvv_hdr_eye",
              element: HEADING,
              data: {
                text: "WHAT DRIVES US",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ca_mvv_hdr_title",
              element: HEADING,
              data: { text: "Mission, Vision & Values", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "ca_mvv_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "The principles that shape how we estimate, sand, finish, and treat every client.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "ca_mvv_g_r0",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "ca_mvv_g_r0c0",
              element: COL,
              data: { animation: "fade-up", animation_delay: 0 },
              elements: [
                {
                  node: "ca_mvv0_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Our Mission panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ca_mvv0",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Target",
                        text: "Deliver hardwood floors that last decades — installed and refinished honestly, on time, and on budget for every New England homeowner we serve, from Boston to Portland.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Our Mission",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ca_mvv_g_r0c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ca_mvv1_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Our Vision panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ca_mvv1",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Eye",
                        text: "To be the most trusted name in hardwood across MA, NH, RI, and Maine — the contractor neighbors recommend without hesitation.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Our Vision",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ca_mvv_g_r0c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "ca_mvv2_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Our Values panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ca_mvv2",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Gem",
                        text: "Craftsmanship. Honesty. Communication. Cleanliness. We hold ourselves to these on every job — small or large.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Our Values",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ca_sets",
      element: SECTION,
      data: { label: "SetsApart", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "ca_sets_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ca_sets_hdr_eye",
              element: HEADING,
              data: {
                text: "WHAT SETS US APART",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ca_sets_hdr_title",
              element: HEADING,
              data: { text: "Why Neighbors Recommend Couple", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "ca_sets_g_r0",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "ca_sets_g_r0c0",
              element: COL,
              data: { animation: "fade-up", animation_delay: 0 },
              elements: [
                {
                  node: "ca_set0",
                  element: FEATURE_CARD,
                  data: {
                    text: "Every sand, stain, and finish handled by experienced hands. We move slowly enough to do it right the first time.",
                    background_image: [
                      {
                        name: "miter_saw.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1505798577917-a65157d3320a?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-80",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Expert Craftsmanship",
                  },
                },
              ],
            },
            {
              node: "ca_sets_g_r0c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ca_set1",
                  element: FEATURE_CARD,
                  data: {
                    text: "White oak, red oak, maple, hickory — selected from suppliers we've worked with for years. Finishes from Bona, Pallmann, and Loba.",
                    background_image: [
                      {
                        name: "parquet_lux.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1680773525468-eda783c5bfe7?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-80",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Quality Materials",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "ca_sets_g_r1",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "ca_sets_g_r1c0",
              element: COL,
              data: { animation: "fade-up", animation_delay: 0 },
              elements: [
                {
                  node: "ca_set2",
                  element: FEATURE_CARD,
                  data: {
                    text: "From first call to final walkthrough, you know the timeline, the price, and what's happening today. No silent days on the job site.",
                    background_image: [
                      {
                        name: "living_blue.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1666871525829-a71efce76005?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-80",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Clean Communication",
                  },
                },
              ],
            },
            {
              node: "ca_sets_g_r1c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ca_set3",
                  element: FEATURE_CARD,
                  data: {
                    text: "Proper subfloor prep. Tight transitions. Perfectly stained risers. Glass-smooth final coat. Details define the floors we leave behind.",
                    background_image: [
                      {
                        name: "luxury_room.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-80",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Detail-Oriented",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ca_prom",
      element: SECTION,
      data: { label: "Promise", class: "py-16 px-4" },
      elements: [
        {
          node: "ca_prom_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ca_prom_hdr_eye",
              element: HEADING,
              data: {
                text: "OUR PROMISE TO YOU",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ca_prom_hdr_title",
              element: HEADING,
              data: { text: "What You Can Always Expect", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "ca_prom_g_r0",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "ca_prom_g_r0c0",
              element: COL,
              data: { animation: "fade-up", animation_delay: 0 },
              elements: [
                {
                  node: "ca_prom0_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "On-Time Delivery panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ca_prom0",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Handshake",
                        text: "Realistic timelines, honored. If something needs to shift, you hear from us first — not after the deadline.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "On-Time Delivery",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ca_prom_g_r0c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ca_prom1_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Quality Guaranteed panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ca_prom1",
                      element: FEATURE_CARD,
                      data: {
                        icon: "ShieldCheck",
                        text: "Workmanship warranty on every refinish and install. If something isn't right after we're done, we come back and fix it.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Quality Guaranteed",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ca_prom_g_r0c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "ca_prom2_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Clean Job Sites panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ca_prom2",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Sparkles",
                        text: "We treat your home like our own. Containment up front, daily clean-up, dust control on every project.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Clean Job Sites",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ca_cta",
      element: SECTION,
      data: { label: "FinalCta", class: "py-20 px-4" },
      elements: [
        {
          node: "ca_cta_panel",
          element: PANEL,
          data: {
            bg_color: "none",
            border_color: "none",
            padding: "none",
            rounded: "none",
            label: "FinalPanel",
            variant: "glass",
            class: "w-full max-w-5xl mx-auto rounded-2xl shadow-xl text-center p-10 md:p-12 bg-[#3B2416] text-white [&_p]:!text-[#FAF6F0]/90 [&_p]:!text-center",
          },
          elements: [
            {
              node: "ca_cta_eye",
              element: HEADING,
              data: {
                text: "FREE IN-HOME ESTIMATES",
                class: "text-[#D9A86C] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ca_cta_title",
              element: HEADING,
              data: {
                text: "Let's Talk About Your Floors",
                class: "mb-4 font-bold !text-white text-center",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "ca_cta_p",
              element: PARAGRAPH,
              data: {
                text: "Free in-home consultation and written estimate anywhere in MA, NH, RI, or Maine. Honest answers, fair pricing, and craftsmanship that lasts.",
                class: "text-lg mb-8 max-w-2xl mx-auto",
              },
            },
            {
              node: "ca_cta_btns",
              element: ROW,
              data: { class: "w-full max-w-lg mx-auto gap-4 justify-center", layout: "[50,50]", spacing: 2 },
              elements: [
                {
                  node: "ca_cta_btns_c0",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "ca_cta_btns_b0",
                      element: LINK,
                      data: {
                        label: "Get A Free Quote",
                        to: "/get-a-quote",
                        variant: "primary",
                        class: "inline-block w-full text-center bg-[#FAF6F0] !text-[#3B2416] hover:bg-white px-6 py-3 rounded-lg font-semibold transition-colors",
                      },
                    },
                  ],
                },
                {
                  node: "ca_cta_btns_c1",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "ca_cta_btns_b1",
                      element: LINK,
                      data: {
                        label: "Contact Us",
                        to: "/contact",
                        variant: "secondary",
                        class: "inline-block w-full text-center border border-[#FAF6F0] !text-[#FAF6F0] !bg-white/10 hover:!bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg font-semibold transition-colors",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"About Couple Hardwood Floors | Family-Run Since 2015\",\"description\":\"A family hardwood flooring company founded in Lynn, MA in 2015. Skilled craftsmanship, dustless sanding and honest communication on every job.\",\"image\":\"https://images.unsplash.com/photo-1779031242515-205111711b23?auto=format&fit=crop&w=1200&h=630&q=80\"}",
});
