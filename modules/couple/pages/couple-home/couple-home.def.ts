// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Couple Home",
  module: "couple",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "ch_hero",
      element: BANNER,
      data: {
        text: "Floors With A Story To Tell",
        class: "bg-black/20 min-h-[85vh] py-12 md:py-20 px-4 md:px-8",
        background_image: [
          {
            name: "living_fireplace.jpg",
            type: "image",
            src: "https://images.unsplash.com/photo-1560184897-1ee3713708ee?auto=format&fit=crop&w=2000&q=80",
          },
        ],
        background_color: "{\"r\":0,\"g\":0,\"b\":0,\"a\":0.45}",
        background_blend_mode: "Multiply",
      },
      elements: [
        {
          node: "ch_hero_inner",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#3B2416]/55 backdrop-blur-sm border border-white/20 shadow-xl text-white [&_p]:!text-[#FAF6F0] [&_p]:!text-center w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center",
          },
          elements: [
            {
              node: "ch_hero_eye",
              element: HEADING,
              data: {
                text: "COUPLE HARDWOOD FLOORS · EST. 2015 · MA / NH / RI / ME",
                class: "text-[#D9A86C] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                animation: "fade-down",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ch_hero_title",
              element: HEADING,
              data: {
                text: "Floors With A Story To Tell",
                class: "mb-4 font-bold !text-white text-center leading-tight",
                animation: "fade-up",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "ch_hero_intro",
              element: PARAGRAPH,
              data: {
                text: "A family-run hardwood flooring company restoring, refinishing, and installing real wood floors across New England. Dustless sanding. Zero-VOC finishes. Craftsmanship that lasts decades.",
                class: "text-base md:text-lg max-w-3xl mx-auto mb-6",
                animation: "fade-up",
              },
            },
            {
              node: "ch_hero_btns",
              element: ROW,
              data: {
                class: "w-full max-w-lg mx-auto gap-4 justify-center",
                layout: "[50,50]",
                spacing: 2,
                animation: "fade-up",
              },
              elements: [
                {
                  node: "ch_hero_btns_c0",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "ch_hero_btns_b0",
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
                  node: "ch_hero_btns_c1",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "ch_hero_btns_b1",
                      element: LINK,
                      data: {
                        label: "See Our Work",
                        to: "/galery",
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
      node: "ch_stats",
      element: SECTION,
      data: { label: "Stats", class: "py-10 px-4 bg-secondary/25" },
      elements: [
        {
          node: "ch_stats_g_r0",
          element: ROW,
          data: { layout: "[25,25,25,25]", spacing: 3, class: "max-w-6xl mx-auto" },
          elements: [
            {
              node: "ch_stats_g_r0c0",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "ch_st0_panel",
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
                      node: "ch_st0_icon",
                      element: ICON,
                      data: { icon: "Calendar", class: "text-primary mx-auto mb-3 w-9 h-9" },
                    },
                    {
                      node: "ch_st0_num",
                      element: HEADING,
                      data: { text: "10+", class: "font-bold text-primary mb-1 text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ch_st0_lbl",
                      element: PARAGRAPH,
                      data: { text: "Years In Business", class: "text-muted-foreground text-sm uppercase tracking-wide mb-0" },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_stats_g_r0c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ch_st1_panel",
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
                      node: "ch_st1_icon",
                      element: ICON,
                      data: { icon: "House", class: "text-primary mx-auto mb-3 w-9 h-9" },
                    },
                    {
                      node: "ch_st1_num",
                      element: HEADING,
                      data: { text: "500+", class: "font-bold text-primary mb-1 text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ch_st1_lbl",
                      element: PARAGRAPH,
                      data: { text: "Floors Completed", class: "text-muted-foreground text-sm uppercase tracking-wide mb-0" },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_stats_g_r0c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "ch_st2_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "New England States",
                    class: "p-6 h-full text-center rounded-xl bg-card border border-border shadow-sm [&_p]:!text-center",
                  },
                  elements: [
                    {
                      node: "ch_st2_icon",
                      element: ICON,
                      data: { icon: "MapPin", class: "text-primary mx-auto mb-3 w-9 h-9" },
                    },
                    {
                      node: "ch_st2_num",
                      element: HEADING,
                      data: { text: "4", class: "font-bold text-primary mb-1 text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ch_st2_lbl",
                      element: PARAGRAPH,
                      data: { text: "New England States", class: "text-muted-foreground text-sm uppercase tracking-wide mb-0" },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_stats_g_r0c3",
              element: COL,
              data: { animation: "fade-up", animation_delay: 450 },
              elements: [
                {
                  node: "ch_st3_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Dust Captured",
                    class: "p-6 h-full text-center rounded-xl bg-card border border-border shadow-sm [&_p]:!text-center",
                  },
                  elements: [
                    {
                      node: "ch_st3_icon",
                      element: ICON,
                      data: { icon: "Wind", class: "text-primary mx-auto mb-3 w-9 h-9" },
                    },
                    {
                      node: "ch_st3_num",
                      element: HEADING,
                      data: { text: "99%", class: "font-bold text-primary mb-1 text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ch_st3_lbl",
                      element: PARAGRAPH,
                      data: { text: "Dust Captured", class: "text-muted-foreground text-sm uppercase tracking-wide mb-0" },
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
      node: "ch_intro",
      element: SECTION,
      data: { label: "Intro", class: "py-16 px-4" },
      elements: [
        {
          node: "ch_intro_row",
          element: ROW,
          data: { layout: "[55,45]", spacing: 4, class: "max-w-6xl mx-auto items-center" },
          elements: [
            {
              node: "ch_intro_tcol",
              element: COL,
              data: {},
              elements: [
                {
                  node: "ch_intro_tb",
                  element: TEXT_BLOCK,
                  data: {},
                  elements: [
                    {
                      node: "ch_intro_eye",
                      element: HEADING,
                      data: {
                        text: "THE COUPLE BEHIND THE FLOORS",
                        class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "ch_intro_title",
                      element: HEADING,
                      data: { text: "Wood Is All We Do", class: "mb-4 font-bold", level: "h2", size: "display" },
                    },
                    {
                      node: "ch_intro_p1",
                      element: PARAGRAPH,
                      data: {
                        text: "We are not a general contractor that also does floors. Hardwood is the whole business — installation, sanding, refinishing, repair, and restoration. That focus is why a Couple floor looks right and lasts.",
                        class: "text-muted-foreground text-lg mb-4",
                      },
                    },
                    {
                      node: "ch_intro_p2",
                      element: PARAGRAPH,
                      data: {
                        text: "Founded in Lynn, MA in 2015 and now working across Massachusetts, New Hampshire, Rhode Island, and Maine — from century-old Boston brownstones to brand-new builds in Portland. Honest written estimates, clean job sites, floors that hold up.",
                        class: "text-muted-foreground text-lg mb-6",
                      },
                    },
                  ],
                },
                {
                  node: "ch_intro_btns",
                  element: ROW,
                  data: { class: "w-full max-w-md gap-4", layout: "[50,50]", spacing: 2 },
                  elements: [
                    {
                      node: "ch_intro_btns_c0",
                      element: COL,
                      data: { class: "text-center" },
                      elements: [
                        {
                          node: "ch_intro_btns_b0",
                          element: LINK,
                          data: {
                            label: "Our Story",
                            to: "/about",
                            variant: "primary",
                            class: "inline-block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold transition-colors",
                          },
                        },
                      ],
                    },
                    {
                      node: "ch_intro_btns_c1",
                      element: COL,
                      data: { class: "text-center" },
                      elements: [
                        {
                          node: "ch_intro_btns_b1",
                          element: LINK,
                          data: {
                            label: "Our Services",
                            to: "/services",
                            variant: "secondary",
                            class: "inline-block w-full text-center border border-primary text-primary hover:bg-primary/10 px-6 py-3 rounded-lg font-semibold transition-colors",
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_intro_icol",
              element: COL,
              data: { animation: "fade-left" },
              elements: [
                {
                  node: "ch_intro_img",
                  element: IMAGE,
                  data: {
                    class: "rounded-xl shadow-xl overflow-hidden",
                    aspect_ratio: "4:3",
                    background_image: [
                      {
                        name: "sander.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1561297331-a9c00b9c2c44?auto=format&fit=crop&w=1200&q=80",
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
      node: "ch_species",
      element: SECTION,
      data: { label: "WoodSpecies", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "ch_species_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ch_species_hdr_eye",
              element: HEADING,
              data: {
                text: "KNOW YOUR WOOD",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ch_species_hdr_title",
              element: HEADING,
              data: { text: "A Species For Every Home", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "ch_species_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "Not sure what you have — or what you want? Here is a quick tour of the hardwoods we install and refinish most across New England.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "ch_species_wrap",
          element: DIV,
          data: { class: "w-full max-w-6xl mx-auto" },
          elements: [
            {
              node: "couple_species_tabs",
              element: TABS,
              data: { class: "!border-0 !p-0 [&_[role=tablist]]:mx-auto [&_[role=tablist]]:flex-wrap" },
              elements: [
                {
                  node: "tab_white_oak",
                  element: TAB,
                  data: { label: "White Oak", droppable: true, draggable: false },
                  elements: [
                    {
                      node: "tab_white_oak_row",
                      element: ROW,
                      data: { layout: "[60,40]", spacing: 4, class: "items-center py-6" },
                      elements: [
                        {
                          node: "tab_white_oak_img_col",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "tab_white_oak_gal",
                              element: GALLERY,
                              data: {
                                class: "!pt-0 rounded-2xl overflow-hidden shadow-lg",
                                arrows: 1,
                                indicators: 1,
                                loop: 1,
                                _cookie_index: "1",
                              },
                              elements: [
                                {
                                  node: "tab_white_oak_g0",
                                  element: IMAGE,
                                  data: {
                                    background_image: [
                                      {
                                        name: "light_oak_plank.jpg",
                                        type: "image",
                                        src: "https://images.unsplash.com/photo-1611072337226-1140ab367200?auto=format&fit=crop&w=1200&q=80",
                                      },
                                    ],
                                  },
                                },
                                {
                                  node: "tab_white_oak_g1",
                                  element: IMAGE,
                                  data: {
                                    background_image: [
                                      {
                                        name: "oak_living.jpg",
                                        type: "image",
                                        src: "https://images.unsplash.com/photo-1771371097061-3befd4b71b59?auto=format&fit=crop&w=1200&q=80",
                                      },
                                    ],
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "tab_white_oak_text_col",
                          element: COL,
                          data: { class: "md:pl-4" },
                          elements: [
                            {
                              node: "tab_white_oak_eye",
                              element: HEADING,
                              data: {
                                text: "HARDWOOD SPECIES",
                                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                                level: "h3",
                                size: "xl",
                              },
                            },
                            {
                              node: "tab_white_oak_name",
                              element: HEADING,
                              data: { text: "White Oak", class: "mb-3 font-bold", level: "h2", size: "4xl" },
                            },
                            {
                              node: "tab_white_oak_blurb",
                              element: PARAGRAPH,
                              data: {
                                text: "The New England standard. Tight, even grain with a subtle golden-brown tone that takes stain beautifully and resists wear. Hardness 1360 on the Janka scale.",
                                class: "text-muted-foreground text-base mb-5 leading-relaxed",
                              },
                            },
                            {
                              node: "tab_white_oak_specs",
                              element: DIV,
                              data: {
                                label: "Specs",
                                class: "mb-5 rounded-xl border border-border bg-card divide-y divide-border overflow-hidden",
                              },
                              elements: [
                                {
                                  node: "tab_white_oak_sp0",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_white_oak_sp0_i",
                                      element: ICON,
                                      data: { icon: "Shield", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_white_oak_sp0_l",
                                      element: PARAGRAPH,
                                      data: { text: "Janka hardness", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_white_oak_sp0_v",
                                      element: PARAGRAPH,
                                      data: { text: "1360", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                                {
                                  node: "tab_white_oak_sp1",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_white_oak_sp1_i",
                                      element: ICON,
                                      data: { icon: "Palette", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_white_oak_sp1_l",
                                      element: PARAGRAPH,
                                      data: { text: "Natural tone", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_white_oak_sp1_v",
                                      element: PARAGRAPH,
                                      data: { text: "Warm golden-brown", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                                {
                                  node: "tab_white_oak_sp2",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_white_oak_sp2_i",
                                      element: ICON,
                                      data: { icon: "Paintbrush", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_white_oak_sp2_l",
                                      element: PARAGRAPH,
                                      data: { text: "Takes stain", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_white_oak_sp2_v",
                                      element: PARAGRAPH,
                                      data: { text: "Excellent", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              node: "tab_white_oak_best",
                              element: PARAGRAPH,
                              data: {
                                text: "Best for: high-traffic homes, modern & classic styles",
                                class: "text-sm text-primary font-medium border-l-4 border-primary pl-4 py-1 mb-6",
                              },
                            },
                            {
                              node: "tab_white_oak_btns",
                              element: ROW,
                              data: { class: "w-full max-w-xs gap-4", layout: "[100]", spacing: 2 },
                              elements: [
                                {
                                  node: "tab_white_oak_btns_c0",
                                  element: COL,
                                  data: { class: "text-center" },
                                  elements: [
                                    {
                                      node: "tab_white_oak_btns_b0",
                                      element: LINK,
                                      data: {
                                        label: "Quote White Oak Floors",
                                        to: "/get-a-quote",
                                        variant: "primary",
                                        class: "inline-block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold transition-colors",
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
                },
                {
                  node: "tab_red_oak",
                  element: TAB,
                  data: { label: "Red Oak", droppable: true, draggable: false },
                  elements: [
                    {
                      node: "tab_red_oak_row",
                      element: ROW,
                      data: {
                        layout: "[60,40]",
                        spacing: 4,
                        class: "items-center py-6",
                        gap: 1,
                        col_padding: "p-0",
                        vertical_alignment: "top",
                        stack_on: "md",
                        reverse_on_mobile: false,
                        row_height: "auto",
                      },
                      elements: [
                        {
                          node: "tab_red_oak_img_col",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "tab_red_oak_gal",
                              element: GALLERY,
                              data: {
                                class: "!pt-0 rounded-2xl overflow-hidden shadow-lg",
                                arrows: 1,
                                indicators: 1,
                                loop: 1,
                                _cookie_index: "1",
                              },
                              elements: [
                                {
                                  node: "tab_red_oak_g0",
                                  element: IMAGE,
                                  data: {
                                    background_image: [
                                      {
                                        name: "oak_grain.jpg",
                                        type: "image",
                                        src: "https://images.unsplash.com/photo-1737094662085-7e0db16198e3?auto=format&fit=crop&w=1200&q=80",
                                      },
                                    ],
                                  },
                                },
                                {
                                  node: "tab_red_oak_g1",
                                  element: IMAGE,
                                  data: {
                                    background_image: [
                                      {
                                        name: "kitchen_red.jpg",
                                        type: "image",
                                        src: "https://images.unsplash.com/photo-1560185008-37a6ea85a4d4?auto=format&fit=crop&w=1200&q=80",
                                      },
                                    ],
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "tab_red_oak_text_col",
                          element: COL,
                          data: { class: "md:pl-4" },
                          elements: [
                            {
                              node: "tab_red_oak_eye",
                              element: HEADING,
                              data: {
                                text: "HARDWOOD SPECIES",
                                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                                level: "h3",
                                size: "xl",
                              },
                            },
                            {
                              node: "tab_red_oak_name",
                              element: HEADING,
                              data: { text: "Red Oak", class: "mb-3 font-bold", level: "h2", size: "4xl" },
                            },
                            {
                              node: "tab_red_oak_blurb",
                              element: PARAGRAPH,
                              data: {
                                text: "The most common hardwood in older Boston-area homes. Pronounced grain, warm pinkish-red undertone, and very forgiving to refinish — which is why so many century-old floors are red oak.",
                                class: "text-muted-foreground text-base mb-5 leading-relaxed",
                              },
                            },
                            {
                              node: "tab_red_oak_specs",
                              element: DIV,
                              data: {
                                label: "Specs",
                                class: "mb-5 rounded-xl border border-border bg-card divide-y divide-border overflow-hidden",
                              },
                              elements: [
                                {
                                  node: "tab_red_oak_sp0",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_red_oak_sp0_i",
                                      element: ICON,
                                      data: { icon: "Shield", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_red_oak_sp0_l",
                                      element: PARAGRAPH,
                                      data: { text: "Janka hardness", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_red_oak_sp0_v",
                                      element: PARAGRAPH,
                                      data: { text: "1290", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                                {
                                  node: "tab_red_oak_sp1",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_red_oak_sp1_i",
                                      element: ICON,
                                      data: { icon: "Palette", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_red_oak_sp1_l",
                                      element: PARAGRAPH,
                                      data: { text: "Natural tone", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_red_oak_sp1_v",
                                      element: PARAGRAPH,
                                      data: { text: "Warm pinkish-red", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                                {
                                  node: "tab_red_oak_sp2",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_red_oak_sp2_i",
                                      element: ICON,
                                      data: { icon: "Paintbrush", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_red_oak_sp2_l",
                                      element: PARAGRAPH,
                                      data: { text: "Takes stain", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_red_oak_sp2_v",
                                      element: PARAGRAPH,
                                      data: { text: "Very good", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              node: "tab_red_oak_best",
                              element: PARAGRAPH,
                              data: {
                                text: "Best for: matching existing floors, traditional homes",
                                class: "text-sm text-primary font-medium border-l-4 border-primary pl-4 py-1 mb-6",
                              },
                            },
                            {
                              node: "tab_red_oak_btns",
                              element: ROW,
                              data: { class: "w-full max-w-xs gap-4", layout: "[100]", spacing: 2 },
                              elements: [
                                {
                                  node: "tab_red_oak_btns_c0",
                                  element: COL,
                                  data: { class: "text-center" },
                                  elements: [
                                    {
                                      node: "tab_red_oak_btns_b0",
                                      element: LINK,
                                      data: {
                                        label: "Quote Red Oak Floors",
                                        to: "/get-a-quote",
                                        variant: "primary",
                                        class: "inline-block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold transition-colors",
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
                },
                {
                  node: "tab_maple",
                  element: TAB,
                  data: { label: "Maple", droppable: true, draggable: false },
                  elements: [
                    {
                      node: "tab_maple_row",
                      element: ROW,
                      data: { layout: "[60,40]", spacing: 4, class: "items-center py-6" },
                      elements: [
                        {
                          node: "tab_maple_img_col",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "tab_maple_gal",
                              element: GALLERY,
                              data: {
                                class: "!pt-0 rounded-2xl overflow-hidden shadow-lg",
                                arrows: 1,
                                indicators: 1,
                                loop: 1,
                                _cookie_index: "1",
                              },
                              elements: [
                                {
                                  node: "tab_maple_g0",
                                  element: IMAGE,
                                  data: {
                                    background_image: [
                                      {
                                        name: "maple_hall.jpg",
                                        type: "image",
                                        src: "https://images.unsplash.com/photo-1575204015311-0fe377370780?auto=format&fit=crop&w=1200&q=80",
                                      },
                                    ],
                                  },
                                },
                                {
                                  node: "tab_maple_g1",
                                  element: IMAGE,
                                  data: {
                                    background_image: [
                                      {
                                        name: "empty_pale.jpg",
                                        type: "image",
                                        src: "https://images.unsplash.com/photo-1639133280761-821824fb6145?auto=format&fit=crop&w=1200&q=80",
                                      },
                                    ],
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "tab_maple_text_col",
                          element: COL,
                          data: { class: "md:pl-4" },
                          elements: [
                            {
                              node: "tab_maple_eye",
                              element: HEADING,
                              data: {
                                text: "HARDWOOD SPECIES",
                                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                                level: "h3",
                                size: "xl",
                              },
                            },
                            {
                              node: "tab_maple_name",
                              element: HEADING,
                              data: { text: "Maple", class: "mb-3 font-bold", level: "h2", size: "4xl" },
                            },
                            {
                              node: "tab_maple_blurb",
                              element: PARAGRAPH,
                              data: {
                                text: "Smooth, near-uniform grain with a pale, creamy color. A clean contemporary look — though its density makes even staining a job for experienced hands.",
                                class: "text-muted-foreground text-base mb-5 leading-relaxed",
                              },
                            },
                            {
                              node: "tab_maple_specs",
                              element: DIV,
                              data: {
                                label: "Specs",
                                class: "mb-5 rounded-xl border border-border bg-card divide-y divide-border overflow-hidden",
                              },
                              elements: [
                                {
                                  node: "tab_maple_sp0",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_maple_sp0_i",
                                      element: ICON,
                                      data: { icon: "Shield", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_maple_sp0_l",
                                      element: PARAGRAPH,
                                      data: { text: "Janka hardness", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_maple_sp0_v",
                                      element: PARAGRAPH,
                                      data: { text: "1450", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                                {
                                  node: "tab_maple_sp1",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_maple_sp1_i",
                                      element: ICON,
                                      data: { icon: "Palette", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_maple_sp1_l",
                                      element: PARAGRAPH,
                                      data: { text: "Natural tone", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_maple_sp1_v",
                                      element: PARAGRAPH,
                                      data: { text: "Pale cream", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                                {
                                  node: "tab_maple_sp2",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_maple_sp2_i",
                                      element: ICON,
                                      data: { icon: "Paintbrush", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_maple_sp2_l",
                                      element: PARAGRAPH,
                                      data: { text: "Takes stain", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_maple_sp2_v",
                                      element: PARAGRAPH,
                                      data: { text: "Tricky — we know how", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              node: "tab_maple_best",
                              element: PARAGRAPH,
                              data: {
                                text: "Best for: bright, minimal interiors",
                                class: "text-sm text-primary font-medium border-l-4 border-primary pl-4 py-1 mb-6",
                              },
                            },
                            {
                              node: "tab_maple_btns",
                              element: ROW,
                              data: { class: "w-full max-w-xs gap-4", layout: "[100]", spacing: 2 },
                              elements: [
                                {
                                  node: "tab_maple_btns_c0",
                                  element: COL,
                                  data: { class: "text-center" },
                                  elements: [
                                    {
                                      node: "tab_maple_btns_b0",
                                      element: LINK,
                                      data: {
                                        label: "Quote Maple Floors",
                                        to: "/get-a-quote",
                                        variant: "primary",
                                        class: "inline-block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold transition-colors",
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
                },
                {
                  node: "tab_hickory",
                  element: TAB,
                  data: { label: "Hickory", droppable: true, draggable: false },
                  elements: [
                    {
                      node: "tab_hickory_row",
                      element: ROW,
                      data: { layout: "[60,40]", spacing: 4, class: "items-center py-6" },
                      elements: [
                        {
                          node: "tab_hickory_img_col",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "tab_hickory_gal",
                              element: GALLERY,
                              data: {
                                class: "!pt-0 rounded-2xl overflow-hidden shadow-lg",
                                arrows: 1,
                                indicators: 1,
                                loop: 1,
                                _cookie_index: "0",
                              },
                              elements: [
                                {
                                  node: "tab_hickory_g0",
                                  element: IMAGE,
                                  data: {
                                    background_image: [
                                      {
                                        name: "hickory_overhead.jpg",
                                        type: "image",
                                        src: "https://images.unsplash.com/photo-1697462247996-51fdc8a1fe0a?auto=format&fit=crop&w=1200&q=80",
                                      },
                                    ],
                                  },
                                },
                                {
                                  node: "tab_hickory_g1",
                                  element: IMAGE,
                                  data: {
                                    background_image: [
                                      {
                                        name: "living_wood.jpg",
                                        type: "image",
                                        src: "https://images.unsplash.com/photo-1724026502211-ff953e813194?auto=format&fit=crop&w=1200&q=80",
                                      },
                                    ],
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "tab_hickory_text_col",
                          element: COL,
                          data: { class: "md:pl-4" },
                          elements: [
                            {
                              node: "tab_hickory_eye",
                              element: HEADING,
                              data: {
                                text: "HARDWOOD SPECIES",
                                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                                level: "h3",
                                size: "xl",
                              },
                            },
                            {
                              node: "tab_hickory_name",
                              element: HEADING,
                              data: { text: "Hickory", class: "mb-3 font-bold", level: "h2", size: "4xl" },
                            },
                            {
                              node: "tab_hickory_blurb",
                              element: PARAGRAPH,
                              data: {
                                text: "The hardest domestic species we install — dramatic grain with wide color variation from blonde to deep brown. Built for busy households, mudrooms, and dogs.",
                                class: "text-muted-foreground text-base mb-5 leading-relaxed",
                              },
                            },
                            {
                              node: "tab_hickory_specs",
                              element: DIV,
                              data: {
                                label: "Specs",
                                class: "mb-5 rounded-xl border border-border bg-card divide-y divide-border overflow-hidden",
                              },
                              elements: [
                                {
                                  node: "tab_hickory_sp0",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_hickory_sp0_i",
                                      element: ICON,
                                      data: { icon: "Shield", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_hickory_sp0_l",
                                      element: PARAGRAPH,
                                      data: { text: "Janka hardness", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_hickory_sp0_v",
                                      element: PARAGRAPH,
                                      data: { text: "1820", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                                {
                                  node: "tab_hickory_sp1",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_hickory_sp1_i",
                                      element: ICON,
                                      data: { icon: "Palette", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_hickory_sp1_l",
                                      element: PARAGRAPH,
                                      data: { text: "Natural tone", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_hickory_sp1_v",
                                      element: PARAGRAPH,
                                      data: { text: "High contrast", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                                {
                                  node: "tab_hickory_sp2",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_hickory_sp2_i",
                                      element: ICON,
                                      data: { icon: "Paintbrush", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_hickory_sp2_l",
                                      element: PARAGRAPH,
                                      data: { text: "Takes stain", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_hickory_sp2_v",
                                      element: PARAGRAPH,
                                      data: { text: "Good", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              node: "tab_hickory_best",
                              element: PARAGRAPH,
                              data: {
                                text: "Best for: rustic & farmhouse styles, max durability",
                                class: "text-sm text-primary font-medium border-l-4 border-primary pl-4 py-1 mb-6",
                              },
                            },
                            {
                              node: "tab_hickory_btns",
                              element: ROW,
                              data: { class: "w-full max-w-xs gap-4", layout: "[100]", spacing: 2 },
                              elements: [
                                {
                                  node: "tab_hickory_btns_c0",
                                  element: COL,
                                  data: { class: "text-center" },
                                  elements: [
                                    {
                                      node: "tab_hickory_btns_b0",
                                      element: LINK,
                                      data: {
                                        label: "Quote Hickory Floors",
                                        to: "/get-a-quote",
                                        variant: "primary",
                                        class: "inline-block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold transition-colors",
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
                },
                {
                  node: "tab_walnut",
                  element: TAB,
                  data: { label: "Walnut", droppable: true, draggable: false },
                  elements: [
                    {
                      node: "tab_walnut_row",
                      element: ROW,
                      data: { layout: "[60,40]", spacing: 4, class: "items-center py-6" },
                      elements: [
                        {
                          node: "tab_walnut_img_col",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "tab_walnut_gal",
                              element: GALLERY,
                              data: {
                                class: "!pt-0 rounded-2xl overflow-hidden shadow-lg",
                                arrows: 1,
                                indicators: 1,
                                loop: 1,
                                _cookie_index: "0",
                              },
                              elements: [
                                {
                                  node: "tab_walnut_g0",
                                  element: IMAGE,
                                  data: {
                                    background_image: [
                                      {
                                        name: "walnut_room.jpg",
                                        type: "image",
                                        src: "https://images.unsplash.com/photo-1737092766075-7e28bf020e06?auto=format&fit=crop&w=1200&q=80",
                                      },
                                    ],
                                  },
                                },
                                {
                                  node: "tab_walnut_g1",
                                  element: IMAGE,
                                  data: {
                                    background_image: [
                                      {
                                        name: "grain_walnut.jpg",
                                        type: "image",
                                        src: "https://images.unsplash.com/photo-1736506159776-22ca388780fa?auto=format&fit=crop&w=1200&q=80",
                                      },
                                    ],
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "tab_walnut_text_col",
                          element: COL,
                          data: { class: "md:pl-4" },
                          elements: [
                            {
                              node: "tab_walnut_eye",
                              element: HEADING,
                              data: {
                                text: "HARDWOOD SPECIES",
                                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                                level: "h3",
                                size: "xl",
                              },
                            },
                            {
                              node: "tab_walnut_name",
                              element: HEADING,
                              data: { text: "Walnut", class: "mb-3 font-bold", level: "h2", size: "4xl" },
                            },
                            {
                              node: "tab_walnut_blurb",
                              element: PARAGRAPH,
                              data: {
                                text: "Naturally rich chocolate-brown with a straight, elegant grain. Softer than oak but unmatched for warmth — a premium choice for studies, bedrooms, and statement rooms.",
                                class: "text-muted-foreground text-base mb-5 leading-relaxed",
                              },
                            },
                            {
                              node: "tab_walnut_specs",
                              element: DIV,
                              data: {
                                label: "Specs",
                                class: "mb-5 rounded-xl border border-border bg-card divide-y divide-border overflow-hidden",
                              },
                              elements: [
                                {
                                  node: "tab_walnut_sp0",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_walnut_sp0_i",
                                      element: ICON,
                                      data: { icon: "Shield", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_walnut_sp0_l",
                                      element: PARAGRAPH,
                                      data: { text: "Janka hardness", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_walnut_sp0_v",
                                      element: PARAGRAPH,
                                      data: { text: "1010", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                                {
                                  node: "tab_walnut_sp1",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_walnut_sp1_i",
                                      element: ICON,
                                      data: { icon: "Palette", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_walnut_sp1_l",
                                      element: PARAGRAPH,
                                      data: { text: "Natural tone", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_walnut_sp1_v",
                                      element: PARAGRAPH,
                                      data: { text: "Deep chocolate brown", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                                {
                                  node: "tab_walnut_sp2",
                                  element: DIV,
                                  data: { class: "flex items-center gap-3 px-4 py-3" },
                                  elements: [
                                    {
                                      node: "tab_walnut_sp2_i",
                                      element: ICON,
                                      data: { icon: "Paintbrush", class: "w-5 h-5 shrink-0 text-primary" },
                                    },
                                    {
                                      node: "tab_walnut_sp2_l",
                                      element: PARAGRAPH,
                                      data: { text: "Takes stain", class: "flex-1 text-sm text-muted-foreground mb-0" },
                                    },
                                    {
                                      node: "tab_walnut_sp2_v",
                                      element: PARAGRAPH,
                                      data: { text: "Rarely needs it", class: "text-sm font-semibold text-right mb-0" },
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              node: "tab_walnut_best",
                              element: PARAGRAPH,
                              data: {
                                text: "Best for: formal & cozy spaces",
                                class: "text-sm text-primary font-medium border-l-4 border-primary pl-4 py-1 mb-6",
                              },
                            },
                            {
                              node: "tab_walnut_btns",
                              element: ROW,
                              data: { class: "w-full max-w-xs gap-4", layout: "[100]", spacing: 2 },
                              elements: [
                                {
                                  node: "tab_walnut_btns_c0",
                                  element: COL,
                                  data: { class: "text-center" },
                                  elements: [
                                    {
                                      node: "tab_walnut_btns_b0",
                                      element: LINK,
                                      data: {
                                        label: "Quote Walnut Floors",
                                        to: "/get-a-quote",
                                        variant: "primary",
                                        class: "inline-block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold transition-colors",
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
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ch_svc",
      element: SECTION,
      data: { label: "Services", class: "py-16 px-4" },
      elements: [
        {
          node: "ch_svc_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ch_svc_hdr_eye",
              element: HEADING,
              data: {
                text: "WHAT WE DO",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ch_svc_hdr_title",
              element: HEADING,
              data: {
                text: "Every Stage Of A Wood Floor's Life",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "ch_svc_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "From the first board to the final coat — and every refinish and repair in between.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "ch_svc_g_r0",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "ch_svc_g_r0c0",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "ch_svc_card0",
                  element: FEATURE_CARD,
                  data: {
                    text: "Solid & engineered hardwood, laid right.",
                    background_image: [
                      {
                        name: "nailgun.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1773430273016-630960da6aa7?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-72",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Installation",
                  },
                },
              ],
            },
            {
              node: "ch_svc_g_r0c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ch_svc_card1",
                  element: FEATURE_CARD,
                  data: {
                    text: "99% dustless. Like-new in days, not weeks.",
                    background_image: [
                      {
                        name: "sander.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1561297331-a9c00b9c2c44?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-72",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Sanding & Refinishing",
                  },
                },
              ],
            },
            {
              node: "ch_svc_g_r0c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "ch_svc_card2",
                  element: FEATURE_CARD,
                  data: {
                    text: "Board swaps and water-damage fixes that vanish.",
                    background_image: [
                      {
                        name: "empty_blue.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1792630861894-ca28a0ce53e9?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-72",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Repair & Restoration",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "ch_svc_g_r1",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "ch_svc_g_r1c0",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "ch_svc_card3",
                  element: FEATURE_CARD,
                  data: {
                    text: "Color-matched in your light, on your wood.",
                    background_image: [
                      {
                        name: "dark_stain.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1690983322335-ddb0eca0229e?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-72",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Custom Staining",
                  },
                },
              ],
            },
            {
              node: "ch_svc_g_r1c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ch_svc_card4",
                  element: FEATURE_CARD,
                  data: {
                    text: "Treads, risers, and rails to match the floor.",
                    background_image: [
                      {
                        name: "oak_stairs.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1755988322058-4d8c1483ae02?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-72",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Stairs & Treads",
                  },
                },
              ],
            },
            {
              node: "ch_svc_g_r1c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "ch_svc_card5",
                  element: FEATURE_CARD,
                  data: {
                    text: "Waterproof LVP with the look of wood — ideal for kitchens and basements.",
                    background_image: [
                      {
                        name: "vinyl_room.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1792628952654-767fda73053c?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-72",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Luxury Vinyl Plank",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "ch_svc_btns",
          element: ROW,
          data: { class: "w-full max-w-xs mx-auto mt-6 justify-center", layout: "[100]", spacing: 2 },
          elements: [
            {
              node: "ch_svc_btns_c0",
              element: COL,
              data: { class: "text-center" },
              elements: [
                {
                  node: "ch_svc_btns_b0",
                  element: LINK,
                  data: {
                    label: "View All Services",
                    to: "/services",
                    variant: "primary",
                    class: "inline-block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold transition-colors",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ch_why",
      element: SECTION,
      data: { label: "WhyUs", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "ch_why_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ch_why_hdr_eye",
              element: HEADING,
              data: {
                text: "WHY COUPLE",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ch_why_hdr_title",
              element: HEADING,
              data: { text: "The Difference Is In The Dust", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "ch_why_g_r0",
          element: ROW,
          data: { layout: "[25,25,25,25]", spacing: 3, class: "max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "ch_why_g_r0c0",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "ch_why0_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Dustless Sanding panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_why0",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Wind",
                        text: "99% dust-capture vents straight into a HEPA vacuum outside. Your air, your furniture, your lungs — protected.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Dustless Sanding",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_why_g_r0c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ch_why1_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Zero-VOC Finishes panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_why1",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Leaf",
                        text: "Water-based polyurethane that's safe for kids and pets and cures in hours, not days.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Zero-VOC Finishes",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_why_g_r0c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "ch_why2_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Licensed & Insured panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_why2",
                      element: FEATURE_CARD,
                      data: {
                        icon: "BadgeCheck",
                        text: "Properly licensed and insured to work across MA, NH, RI, and Maine — with a workmanship warranty on every job.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Licensed & Insured",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_why_g_r0c3",
              element: COL,
              data: { animation: "fade-up", animation_delay: 450 },
              elements: [
                {
                  node: "ch_why3_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Referral-Driven panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_why3",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Users",
                        text: "Most new work comes from neighbors of the last job. We earn it one floor at a time.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Referral-Driven",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          node: "ch_why_hl",
          element: PANEL,
          data: {
            bg_color: "none",
            border_color: "none",
            padding: "none",
            rounded: "none",
            label: "Free estimate highlight",
            class: "w-full max-w-6xl mx-auto mt-4 p-6 rounded-xl border border-primary/30 bg-primary/5",
          },
          elements: [
            {
              node: "ch_why_hl_tbi",
              element: FEATURE_CARD,
              data: {
                icon: "Calculator",
                text: "Pick your rooms, square footage and finish in our quote calculator and get a ballpark price in minutes — then we confirm it with a free in-home visit.",
                class: "text-left",
                variant: "plain",
                align: "start",
                icon_size: "md",
                title: "Instant Online Quote",
              },
            },
          ],
        },
      ],
    },
    {
      node: "ch_proc",
      element: SECTION,
      data: { label: "Process", class: "py-16 px-4" },
      elements: [
        {
          node: "ch_proc_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ch_proc_hdr_eye",
              element: HEADING,
              data: {
                text: "HOW IT GOES",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ch_proc_hdr_title",
              element: HEADING,
              data: { text: "Four Steps, No Surprises", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "ch_proc_g_r0",
          element: ROW,
          data: { layout: "[25,25,25,25]", spacing: 3, class: "max-w-6xl mx-auto mb-6 mt-4" },
          elements: [
            {
              node: "ch_proc_g_r0c0",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "ch_proc0_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Step 1",
                    class: "p-6 pt-10 relative h-full bg-card rounded-xl border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_proc0_num",
                      element: DIV,
                      data: {
                        class: "absolute -top-5 left-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md",
                        text: "1",
                      },
                    },
                    {
                      node: "ch_proc0_t",
                      element: HEADING,
                      data: { text: "Estimate", class: "font-bold text-xl mb-2", level: "h3", size: "xl" },
                    },
                    {
                      node: "ch_proc0_txt",
                      element: PARAGRAPH,
                      data: {
                        text: "Free in-home visit, measurements, moisture check, written quote.",
                        class: "text-muted-foreground text-sm mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_proc_g_r0c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ch_proc1_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Step 2",
                    class: "p-6 pt-10 relative h-full bg-card rounded-xl border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_proc1_num",
                      element: DIV,
                      data: {
                        class: "absolute -top-5 left-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md",
                        text: "2",
                      },
                    },
                    {
                      node: "ch_proc1_t",
                      element: HEADING,
                      data: { text: "Prep", class: "font-bold text-xl mb-2", level: "h3", size: "xl" },
                    },
                    {
                      node: "ch_proc1_txt",
                      element: PARAGRAPH,
                      data: {
                        text: "Furniture moved, doorways sealed, HVAC covered, containment up.",
                        class: "text-muted-foreground text-sm mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_proc_g_r0c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "ch_proc2_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Step 3",
                    class: "p-6 pt-10 relative h-full bg-card rounded-xl border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_proc2_num",
                      element: DIV,
                      data: {
                        class: "absolute -top-5 left-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md",
                        text: "3",
                      },
                    },
                    {
                      node: "ch_proc2_t",
                      element: HEADING,
                      data: { text: "Finish", class: "font-bold text-xl mb-2", level: "h3", size: "xl" },
                    },
                    {
                      node: "ch_proc2_txt",
                      element: PARAGRAPH,
                      data: {
                        text: "Dustless sand, custom stain, 2–3 coats of premium polyurethane.",
                        class: "text-muted-foreground text-sm mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_proc_g_r0c3",
              element: COL,
              data: { animation: "fade-up", animation_delay: 450 },
              elements: [
                {
                  node: "ch_proc3_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Step 4",
                    class: "p-6 pt-10 relative h-full bg-card rounded-xl border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_proc3_num",
                      element: DIV,
                      data: {
                        class: "absolute -top-5 left-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md",
                        text: "4",
                      },
                    },
                    {
                      node: "ch_proc3_t",
                      element: HEADING,
                      data: { text: "Reveal", class: "font-bold text-xl mb-2", level: "h3", size: "xl" },
                    },
                    {
                      node: "ch_proc3_txt",
                      element: PARAGRAPH,
                      data: {
                        text: "Walk-on in 24h, full cure in 7 days, final walkthrough together.",
                        class: "text-muted-foreground text-sm mb-0",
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
      node: "ch_gal",
      element: SECTION,
      data: { label: "Inspiration", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "ch_gal_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ch_gal_hdr_eye",
              element: HEADING,
              data: {
                text: "THE TRANSFORMATION",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ch_gal_hdr_title",
              element: HEADING,
              data: { text: "Finishes That Change A Room", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "ch_gal_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "Sanded, stained and sealed — a look at the styles and finishes we deliver across New England.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "couple_ba_gallery",
          element: GALLERY,
          data: {
            class: "w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl",
            arrows: 1,
            indicators: 1,
            loop: 1,
            thumbs: 1,
            _cookie_index: "5",
          },
          elements: [
            {
              node: "ch_gal0",
              element: IMAGE,
              data: {
                background_image: [
                  {
                    name: "modern_room_oak2.jpg",
                    type: "image",
                    src: "https://images.unsplash.com/photo-1783125127015-bf513362480b?auto=format&fit=crop&w=1800&q=80",
                  },
                ],
                color_overlay: "rgba(0,0,0,0.15)",
              },
            },
            {
              node: "ch_gal1",
              element: IMAGE,
              data: {
                background_image: [
                  {
                    name: "living_herringbone.jpg",
                    type: "image",
                    src: "https://images.unsplash.com/photo-1769736436809-eab3de70b175?auto=format&fit=crop&w=1800&q=80",
                  },
                ],
                color_overlay: "rgba(0,0,0,0.15)",
              },
            },
            {
              node: "ch_gal2",
              element: IMAGE,
              data: {
                background_image: [
                  {
                    name: "empty_blue.jpg",
                    type: "image",
                    src: "https://images.unsplash.com/photo-1792630861894-ca28a0ce53e9?auto=format&fit=crop&w=1800&q=80",
                  },
                ],
                color_overlay: "rgba(0,0,0,0.15)",
              },
            },
            {
              node: "ch_gal3",
              element: IMAGE,
              data: {
                background_image: [
                  {
                    name: "empty_grey_dark.jpg",
                    type: "image",
                    src: "https://images.unsplash.com/photo-1792630861888-8dd18579d7f8?auto=format&fit=crop&w=1800&q=80",
                  },
                ],
                color_overlay: "rgba(0,0,0,0.15)",
              },
            },
            {
              node: "ch_gal4",
              element: IMAGE,
              data: {
                background_image: [
                  {
                    name: "oak_stairs.jpg",
                    type: "image",
                    src: "https://images.unsplash.com/photo-1755988322058-4d8c1483ae02?auto=format&fit=crop&w=1800&q=80",
                  },
                ],
                color_overlay: "rgba(0,0,0,0.15)",
              },
            },
            {
              node: "ch_gal5",
              element: IMAGE,
              data: {
                background_image: [
                  {
                    name: "living_wood.jpg",
                    type: "image",
                    src: "https://images.unsplash.com/photo-1724026502211-ff953e813194?auto=format&fit=crop&w=1800&q=80",
                  },
                ],
                color_overlay: "rgba(0,0,0,0.15)",
              },
            },
          ],
        },
        {
          node: "ch_gal_btns",
          element: ROW,
          data: { class: "w-full max-w-md mx-auto mt-8 gap-4 justify-center", layout: "[50,50]", spacing: 2 },
          elements: [
            {
              node: "ch_gal_btns_c0",
              element: COL,
              data: { class: "text-center" },
              elements: [
                {
                  node: "ch_gal_btns_b0",
                  element: LINK,
                  data: {
                    label: "Browse The Gallery",
                    to: "/galery",
                    variant: "secondary",
                    class: "inline-block w-full text-center border border-primary text-primary hover:bg-primary/10 px-6 py-3 rounded-lg font-semibold transition-colors",
                  },
                },
              ],
            },
            {
              node: "ch_gal_btns_c1",
              element: COL,
              data: { class: "text-center" },
              elements: [
                {
                  node: "ch_gal_btns_b1",
                  element: LINK,
                  data: {
                    label: "See Projects",
                    to: "/projects",
                    variant: "secondary",
                    class: "inline-block w-full text-center border border-primary text-primary hover:bg-primary/10 px-6 py-3 rounded-lg font-semibold transition-colors",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ch_stain",
      element: SECTION,
      data: { label: "Stains", class: "py-16 px-4" },
      elements: [
        {
          node: "ch_stain_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ch_stain_hdr_eye",
              element: HEADING,
              data: {
                text: "FIND YOUR FINISH",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ch_stain_hdr_title",
              element: HEADING,
              data: { text: "Stain & Finish Options", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "ch_stain_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "Six of our most-requested finishes — but we color-match to anything. We always sample on your actual wood, in your actual light, before committing.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "ch_stain_g_r0",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-5xl mx-auto mb-5" },
          elements: [
            {
              node: "ch_stain_g_r0c0",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "ch_stain0",
                  element: FEATURE_CARD,
                  data: {
                    text: "No stain — sealed to let the grain speak.",
                    background_image: [
                      {
                        name: "light_oak_plank.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1611072337226-1140ab367200?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-48",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Natural",
                  },
                },
              ],
            },
            {
              node: "ch_stain_g_r0c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ch_stain1",
                  element: FEATURE_CARD,
                  data: {
                    text: "Classic warm honey tone, the New England default.",
                    background_image: [
                      {
                        name: "honey_glow.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1607403219525-6c60fa4f20fa?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-48",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Golden Oak",
                  },
                },
              ],
            },
            {
              node: "ch_stain_g_r0c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "ch_stain2",
                  element: FEATURE_CARD,
                  data: {
                    text: "Mid-brown with a soft grey undertone.",
                    background_image: [
                      {
                        name: "kitchen_hard.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1560185127-2d06c6d08d3d?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-48",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Provincial",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "ch_stain_g_r1",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-5xl mx-auto mb-5" },
          elements: [
            {
              node: "ch_stain_g_r1c0",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "ch_stain3",
                  element: FEATURE_CARD,
                  data: {
                    text: "Rich espresso brown — formal and grounding.",
                    background_image: [
                      {
                        name: "walnut_room.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1737092766075-7e28bf020e06?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-48",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Dark Walnut",
                  },
                },
              ],
            },
            {
              node: "ch_stain_g_r1c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ch_stain4",
                  element: FEATURE_CARD,
                  data: {
                    text: "Near-black, dramatic, modern. Shows every detail.",
                    background_image: [
                      {
                        name: "ebony.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1690983321303-f510e0575644?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-48",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Ebony",
                  },
                },
              ],
            },
            {
              node: "ch_stain_g_r1c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "ch_stain5",
                  element: FEATURE_CARD,
                  data: {
                    text: "Pale, coastal, airy — Scandinavian-leaning.",
                    background_image: [
                      {
                        name: "whitewash_herringbone.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1637858565635-ae027c4da77e?auto=format&fit=crop&w=1000&q=80",
                      },
                    ],
                    overlay_intensity: "strong",
                    content_position: "overlay",
                    hover_effect: 1,
                    variant: "elevated",
                    image_height: "h-48",
                    class: "rounded-xl overflow-hidden shadow-md",
                    title: "Whitewashed",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "ch_areas",
      element: SECTION,
      data: { label: "ServiceAreas", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "ch_areas_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ch_areas_hdr_eye",
              element: HEADING,
              data: {
                text: "WHERE WE WORK",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ch_areas_hdr_title",
              element: HEADING,
              data: { text: "Four New England States", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "ch_areas_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "Based in Lynn, MA — proudly serving homeowners across Massachusetts, New Hampshire, Rhode Island, and Maine.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "ch_areas_g_r0",
          element: ROW,
          data: { layout: "[25,25,25,25]", spacing: 3, class: "max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "ch_areas_g_r0c0",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "ch_area0_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Massachusetts",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm text-center [&_p]:!text-center",
                  },
                  elements: [
                    {
                      node: "ch_area0_ab",
                      element: HEADING,
                      data: { text: "MA", class: "mb-1 font-bold text-primary text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ch_area0_st",
                      element: HEADING,
                      data: { text: "Massachusetts", class: "mb-3 font-bold text-base text-center", level: "h3", size: "xl" },
                    },
                    {
                      node: "ch_area0_ci",
                      element: PARAGRAPH,
                      data: {
                        text: "Boston · Lynn · Brookline · Cambridge · Salem · Newton · Worcester · Springfield",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_areas_g_r0c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "ch_area1_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "New Hampshire",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm text-center [&_p]:!text-center",
                  },
                  elements: [
                    {
                      node: "ch_area1_ab",
                      element: HEADING,
                      data: { text: "NH", class: "mb-1 font-bold text-primary text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ch_area1_st",
                      element: HEADING,
                      data: { text: "New Hampshire", class: "mb-3 font-bold text-base text-center", level: "h3", size: "xl" },
                    },
                    {
                      node: "ch_area1_ci",
                      element: PARAGRAPH,
                      data: {
                        text: "Manchester · Nashua · Portsmouth · Concord · Dover · Salem · Derry · Hampton",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_areas_g_r0c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "ch_area2_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Rhode Island",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm text-center [&_p]:!text-center",
                  },
                  elements: [
                    {
                      node: "ch_area2_ab",
                      element: HEADING,
                      data: { text: "RI", class: "mb-1 font-bold text-primary text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ch_area2_st",
                      element: HEADING,
                      data: { text: "Rhode Island", class: "mb-3 font-bold text-base text-center", level: "h3", size: "xl" },
                    },
                    {
                      node: "ch_area2_ci",
                      element: PARAGRAPH,
                      data: {
                        text: "Providence · Warwick · Cranston · Pawtucket · Newport · East Providence",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_areas_g_r0c3",
              element: COL,
              data: { animation: "fade-up", animation_delay: 450 },
              elements: [
                {
                  node: "ch_area3_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Maine",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm text-center [&_p]:!text-center",
                  },
                  elements: [
                    {
                      node: "ch_area3_ab",
                      element: HEADING,
                      data: { text: "ME", class: "mb-1 font-bold text-primary text-center", level: "h2", size: "display" },
                    },
                    {
                      node: "ch_area3_st",
                      element: HEADING,
                      data: { text: "Maine", class: "mb-3 font-bold text-base text-center", level: "h3", size: "xl" },
                    },
                    {
                      node: "ch_area3_ci",
                      element: PARAGRAPH,
                      data: {
                        text: "Portland · South Portland · Saco · Biddeford · Kittery · York · Kennebunk",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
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
      node: "ch_rev",
      element: SECTION,
      data: { label: "Reviews", class: "py-16 px-4" },
      elements: [
        {
          node: "ch_rev_panel",
          element: PANEL,
          data: {
            bg_color: "none",
            border_color: "none",
            padding: "none",
            rounded: "none",
            label: "Reviews",
            class: "w-full max-w-4xl mx-auto p-8 md:p-10 rounded-2xl bg-card border border-border shadow-sm text-center [&_p]:!text-center",
          },
          elements: [
            {
              node: "ch_rev_icon",
              element: ICON,
              data: { icon: "Star", class: "text-primary mx-auto mb-3 w-10 h-10" },
            },
            {
              node: "ch_rev_title",
              element: HEADING,
              data: {
                text: "Most Of Our Work Comes From Referrals",
                class: "mb-3 font-bold text-center",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "ch_rev_p",
              element: PARAGRAPH,
              data: {
                text: "Read what homeowners say about working with us — or leave a review of your own project.",
                class: "text-muted-foreground text-lg mb-6",
              },
            },
            {
              node: "ch_rev_btns",
              element: ROW,
              data: { class: "w-full max-w-md mx-auto gap-4 justify-center", layout: "[50,50]", spacing: 2 },
              elements: [
                {
                  node: "ch_rev_btns_c0",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "ch_rev_btns_b0",
                      element: LINK,
                      data: {
                        label: "Read Reviews",
                        to: "/reviews",
                        variant: "primary",
                        class: "inline-block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold transition-colors",
                      },
                    },
                  ],
                },
                {
                  node: "ch_rev_btns_c1",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "ch_rev_btns_b1",
                      element: LINK,
                      data: {
                        label: "Leave A Review",
                        to: "/reviews",
                        variant: "secondary",
                        class: "inline-block w-full text-center border border-primary text-primary hover:bg-primary/10 px-6 py-3 rounded-lg font-semibold transition-colors",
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
      node: "ch_faq",
      element: SECTION,
      data: { label: "FAQ", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "ch_faq_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ch_faq_hdr_eye",
              element: HEADING,
              data: {
                text: "ANSWERS",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ch_faq_hdr_title",
              element: HEADING,
              data: { text: "Frequently Asked Questions", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "ch_faq_g_r0",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-5xl mx-auto mb-4" },
          elements: [
            {
              node: "ch_faq_g_r0c0",
              element: COL,
              data: {},
              elements: [
                {
                  node: "ch_faq0_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "How long does refinishing take?",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_faq0_q",
                      element: HEADING,
                      data: {
                        text: "How long does refinishing take?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "ch_faq0_a",
                      element: PARAGRAPH,
                      data: {
                        text: "Most projects run 3–5 days end to end — sanding, optional stain, then 2–3 coats with cure time between each.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_faq_g_r0c1",
              element: COL,
              data: {},
              elements: [
                {
                  node: "ch_faq1_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Is the sanding really dustless?",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_faq1_q",
                      element: HEADING,
                      data: {
                        text: "Is the sanding really dustless?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "ch_faq1_a",
                      element: PARAGRAPH,
                      data: {
                        text: "99% dust capture vented into a HEPA vacuum outside. Some fine residue is unavoidable, but it is nothing like traditional sanding.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          node: "ch_faq_g_r1",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-5xl mx-auto mb-4" },
          elements: [
            {
              node: "ch_faq_g_r1c0",
              element: COL,
              data: {},
              elements: [
                {
                  node: "ch_faq2_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Do you travel to NH, RI, and Maine?",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_faq2_q",
                      element: HEADING,
                      data: {
                        text: "Do you travel to NH, RI, and Maine?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "ch_faq2_a",
                      element: PARAGRAPH,
                      data: {
                        text: "Yes — all four New England states. For projects outside Greater Boston we batch travel days and plan multi-day jobs accordingly.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_faq_g_r1c1",
              element: COL,
              data: {},
              elements: [
                {
                  node: "ch_faq3_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Water-based or oil-based polyurethane?",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_faq3_q",
                      element: HEADING,
                      data: {
                        text: "Water-based or oil-based polyurethane?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "ch_faq3_a",
                      element: PARAGRAPH,
                      data: {
                        text: "Default is water-based — zero-VOC, fast cure, stays clear for decades. Oil-based available on request for a warmer amber tone.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          node: "ch_faq_g_r2",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-5xl mx-auto mb-4" },
          elements: [
            {
              node: "ch_faq_g_r2c0",
              element: COL,
              data: {},
              elements: [
                {
                  node: "ch_faq4_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "How soon can we walk on them?",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_faq4_q",
                      element: HEADING,
                      data: {
                        text: "How soon can we walk on them?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "ch_faq4_a",
                      element: PARAGRAPH,
                      data: {
                        text: "Socks at 24 hours, furniture at 48–72 hours, area rugs after 7 days, full cure at 14–30 days depending on finish.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ch_faq_g_r2c1",
              element: COL,
              data: {},
              elements: [
                {
                  node: "ch_faq5_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Can you match my existing floor?",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ch_faq5_q",
                      element: HEADING,
                      data: {
                        text: "Can you match my existing floor?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "ch_faq5_a",
                      element: PARAGRAPH,
                      data: {
                        text: "Almost always. We color-match stain and feather in new boards so repairs and additions blend with what you already have.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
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
      node: "ch_cta",
      element: SECTION,
      data: { label: "FinalCta", class: "py-20 px-4" },
      elements: [
        {
          node: "ch_cta_panel",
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
              node: "ch_cta_eye",
              element: HEADING,
              data: {
                text: "FREE IN-HOME ESTIMATES",
                class: "text-[#D9A86C] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ch_cta_title",
              element: HEADING,
              data: {
                text: "Let's Bring Your Floors Back To Life",
                class: "mb-4 font-bold !text-white text-center",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "ch_cta_p",
              element: PARAGRAPH,
              data: {
                text: "Free in-home consultation and written estimate anywhere in MA, NH, RI, or Maine.",
                class: "text-lg mb-8 max-w-2xl mx-auto",
              },
            },
            {
              node: "ch_cta_btns",
              element: ROW,
              data: { class: "w-full max-w-lg mx-auto gap-4 justify-center", layout: "[50,50]", spacing: 2 },
              elements: [
                {
                  node: "ch_cta_btns_c0",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "ch_cta_btns_b0",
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
                  node: "ch_cta_btns_c1",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "ch_cta_btns_b1",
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
  seo: "{\"title\":\"Couple Hardwood Floors | Hardwood Flooring in New England\",\"description\":\"Family-run hardwood flooring in MA, NH, RI and Maine: installation, dustless sanding, refinishing, staining, repair and luxury vinyl. Free estimates.\",\"image\":\"https://images.unsplash.com/photo-1560184897-1ee3713708ee?auto=format&fit=crop&w=1200&h=630&q=80\"}",
  __version__: 7,
  __ENTITY__: "Page Builder",
});
