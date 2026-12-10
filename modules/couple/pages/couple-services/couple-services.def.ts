// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Couple Services",
  module: "couple",
  doc_structure: [
    {
      node: "cs_hero",
      element: BANNER,
      data: {
        text: "Complete Hardwood Floor Care",
        class: "bg-black/20 min-h-[50vh] py-12 md:py-20 px-4 md:px-8",
        background_image: [
          {
            name: "living_wood.jpg",
            type: "image",
            src: "https://images.unsplash.com/photo-1724026502211-ff953e813194?auto=format&fit=crop&w=2000&q=80",
          },
        ],
        background_color: "{\"r\":0,\"g\":0,\"b\":0,\"a\":0.45}",
        background_blend_mode: "Multiply",
        full_height: 0,
      },
      elements: [
        {
          node: "cs_hero_inner",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#3B2416]/55 backdrop-blur-sm border border-white/20 shadow-xl text-white [&_p]:!text-[#FAF6F0] [&_p]:!text-center w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center",
          },
          elements: [
            {
              node: "cs_hero_eye",
              element: HEADING,
              data: {
                text: "OUR SERVICES",
                class: "text-[#D9A86C] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                animation: "fade-down",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cs_hero_title",
              element: HEADING,
              data: {
                text: "Complete Hardwood Floor Care",
                class: "mb-4 font-bold !text-white text-center leading-tight",
                animation: "fade-up",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "cs_hero_intro",
              element: PARAGRAPH,
              data: {
                text: "Installation, sanding, refinishing, repair, and restoration — handled end-to-end by one team. Dustless system, zero-VOC finishes, and clear written estimates on every job across Massachusetts, New Hampshire, Rhode Island, and Maine.",
                class: "text-base md:text-lg max-w-3xl mx-auto mb-6",
                animation: "fade-up",
              },
            },
            {
              node: "cs_hero_btns",
              element: ROW,
              data: {
                class: "w-full max-w-lg mx-auto gap-4 justify-center",
                layout: "[50,50]",
                spacing: 2,
                animation: "fade-up",
              },
              elements: [
                {
                  node: "cs_hero_btns_c0",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "cs_hero_btns_b0",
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
                  node: "cs_hero_btns_c1",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "cs_hero_btns_b1",
                      element: LINK,
                      data: {
                        label: "About Couple",
                        to: "/about",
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
      node: "cs_coll",
      element: SECTION,
      data: { label: "Catalog", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "cs_coll_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "cs_coll_hdr_eye",
              element: HEADING,
              data: {
                text: "WHAT WE OFFER",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cs_coll_hdr_title",
              element: HEADING,
              data: { text: "Our Services", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "cs_coll_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "Pick a service to see what's included, how it works and how to get it scheduled.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "cs_coll_wrap",
          element: DIV,
          data: { class: "w-full max-w-6xl mx-auto" },
          elements: [
            {
              node: "collection1_el139507149926",
              element: COLLECTION,
              data: {
                animation_duration: 1000,
                options: "Service",
                detail_layout: "page",
                columns: 4,
                page_size: 12,
                featured_only: 1,
              },
            },
          ],
        },
      ],
    },
    {
      node: "cs_install",
      element: SECTION,
      data: { label: "New Floors, Installed Right", class: "py-16 px-4" },
      elements: [
        {
          node: "cs_install_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "cs_install_hdr_eye",
              element: HEADING,
              data: {
                text: "INSTALLATION",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cs_install_hdr_title",
              element: HEADING,
              data: { text: "New Floors, Installed Right", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "cs_install_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "Solid, engineered, pattern and luxury vinyl floors — installed with proper subfloor prep, moisture testing and clean transitions.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "cs_install_wrap",
          element: DIV,
          data: { class: "w-full max-w-6xl mx-auto" },
          elements: [
            {
              node: "cs_install_coll",
              element: COLLECTION,
              data: {
                options: "Service",
                detail_layout: "page",
                columns: 4,
                page_size: 12,
                category: "Installation",
                exclude_featured: 1,
              },
            },
          ],
        },
      ],
    },
    {
      node: "cs_refinish",
      element: SECTION,
      data: { label: "Sanding, Staining & Finishing", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "cs_refinish_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "cs_refinish_hdr_eye",
              element: HEADING,
              data: {
                text: "REFINISHING",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cs_refinish_hdr_title",
              element: HEADING,
              data: { text: "Sanding, Staining & Finishing", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "cs_refinish_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "Worn floors don't need replacing — they need refinishing. Our dustless system makes the process clean, fast, and safer for your home.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "cs_refinish_wrap",
          element: DIV,
          data: { class: "w-full max-w-6xl mx-auto" },
          elements: [
            {
              node: "cs_refinish_coll",
              element: COLLECTION,
              data: {
                options: "Service",
                detail_layout: "page",
                columns: 3,
                page_size: 12,
                category: "Refinishing",
                exclude_featured: 1,
              },
            },
          ],
        },
      ],
    },
    {
      node: "cs_repair",
      element: SECTION,
      data: { label: "Fix It Before You Replace It", class: "py-16 px-4" },
      elements: [
        {
          node: "cs_repair_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "cs_repair_hdr_eye",
              element: HEADING,
              data: {
                text: "REPAIR & RESTORATION",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cs_repair_hdr_title",
              element: HEADING,
              data: { text: "Fix It Before You Replace It", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "cs_repair_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "Water damage, deep scratches, gaps, or a few rotten boards? Almost always cheaper and better to repair than to replace.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "cs_repair_wrap",
          element: DIV,
          data: { class: "w-full max-w-6xl mx-auto" },
          elements: [
            {
              node: "cs_repair_coll",
              element: COLLECTION,
              data: {
                options: "Service",
                detail_layout: "page",
                columns: 3,
                page_size: 12,
                category: "Repair & Restoration",
                exclude_featured: 1,
              },
            },
          ],
        },
      ],
    },
    {
      node: "cs_inc",
      element: SECTION,
      data: { label: "Included", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "cs_inc_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "cs_inc_hdr_eye",
              element: HEADING,
              data: {
                text: "STANDARD ON EVERY JOB",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cs_inc_hdr_title",
              element: HEADING,
              data: { text: "What's Included", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "cs_inc_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "Every Couple Hardwood Floors project comes with the same baseline of professionalism — small job or whole-home.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "cs_inc_row",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-5xl mx-auto" },
          elements: [
            {
              node: "cs_inc_ca",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "cs_inc_pa",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Included",
                    class: "p-8 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "cs_inc_mda",
                      element: MARKDOWN,
                      data: {
                        label: "Included",
                        value: `### Planning & Pricing

* Free in-home consultation
* Subfloor moisture & flatness check
* Detailed written estimate, line-itemed
* Material choices: species, grade, finish, stain
* Project timeline with cure dates
* Written contract before any work starts`,
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "cs_inc_cb",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "cs_inc_pb",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Included",
                    class: "p-8 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "cs_inc_mdb",
                      element: MARKDOWN,
                      data: {
                        label: "Included",
                        value: `### On The Job

* 99% dustless sanding system
* Zero-VOC water-based finishes (default)
* Furniture moved, doorways sealed, HVAC vents covered
* Daily clean-up & progress updates
* 2–3 coats of premium polyurethane (Bona/Loba)
* Workmanship warranty on every refinish & install`,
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
      node: "cs_proc",
      element: SECTION,
      data: { label: "Process", class: "py-16 px-4" },
      elements: [
        {
          node: "cs_proc_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "cs_proc_hdr_eye",
              element: HEADING,
              data: {
                text: "HOW WE WORK",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cs_proc_hdr_title",
              element: HEADING,
              data: { text: "From First Visit To Final Coat", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "cs_proc_hdr_p",
              element: PARAGRAPH,
              data: {
                text: "Four clear steps so you always know what's happening — and what's next.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "cs_proc_g_r0",
          element: ROW,
          data: { layout: "[25,25,25,25]", spacing: 3, class: "max-w-6xl mx-auto mb-6 mt-4" },
          elements: [
            {
              node: "cs_proc_g_r0c0",
              element: COL,
              data: { animation: "fade-up", animation_delay: 0 },
              elements: [
                {
                  node: "cs_proc0_panel",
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
                      node: "cs_proc0_num",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "absolute -top-5 left-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md",
                        text: "1",
                      },
                    },
                    {
                      node: "cs_proc0_t",
                      element: HEADING,
                      data: { text: "Free Estimate", class: "font-bold text-xl mb-2", level: "h3", size: "xl" },
                    },
                    {
                      node: "cs_proc0_txt",
                      element: PARAGRAPH,
                      data: {
                        text: "We visit your home, measure the rooms, check subfloor and moisture, and leave you with a clear written estimate.",
                        class: "text-muted-foreground text-sm mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "cs_proc_g_r0c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: 150 },
              elements: [
                {
                  node: "cs_proc1_panel",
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
                      node: "cs_proc1_num",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "absolute -top-5 left-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md",
                        text: "2",
                      },
                    },
                    {
                      node: "cs_proc1_t",
                      element: HEADING,
                      data: { text: "Prep & Protect", class: "font-bold text-xl mb-2", level: "h3", size: "xl" },
                    },
                    {
                      node: "cs_proc1_txt",
                      element: PARAGRAPH,
                      data: {
                        text: "Furniture moved, doorways sealed, HVAC vents covered. Containment set up before a single board comes up.",
                        class: "text-muted-foreground text-sm mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "cs_proc_g_r0c2",
              element: COL,
              data: { animation: "fade-up", animation_delay: 300 },
              elements: [
                {
                  node: "cs_proc2_panel",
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
                      node: "cs_proc2_num",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "absolute -top-5 left-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md",
                        text: "3",
                      },
                    },
                    {
                      node: "cs_proc2_t",
                      element: HEADING,
                      data: { text: "Sand & Finish", class: "font-bold text-xl mb-2", level: "h3", size: "xl" },
                    },
                    {
                      node: "cs_proc2_txt",
                      element: PARAGRAPH,
                      data: {
                        text: "Dustless sanding to clean wood, custom stain (if any), then 2–3 coats of premium polyurethane with light buffing between each.",
                        class: "text-muted-foreground text-sm mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "cs_proc_g_r0c3",
              element: COL,
              data: { animation: "fade-up", animation_delay: 450 },
              elements: [
                {
                  node: "cs_proc3_panel",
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
                      node: "cs_proc3_num",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "absolute -top-5 left-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md",
                        text: "4",
                      },
                    },
                    {
                      node: "cs_proc3_t",
                      element: HEADING,
                      data: { text: "Cure & Reveal", class: "font-bold text-xl mb-2", level: "h3", size: "xl" },
                    },
                    {
                      node: "cs_proc3_txt",
                      element: PARAGRAPH,
                      data: {
                        text: "Walk-on time in 24 hours, full cure in 7 days. Final walkthrough so you sign off on every detail before we leave.",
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
      node: "cs_faq",
      element: SECTION,
      data: { label: "FAQ", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "cs_faq_hdr",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "cs_faq_hdr_eye",
              element: HEADING,
              data: {
                text: "ANSWERS",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cs_faq_hdr_title",
              element: HEADING,
              data: { text: "Frequently Asked Questions", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "cs_faq_g_r0",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-5xl mx-auto mb-4" },
          elements: [
            {
              node: "cs_faq_g_r0c0",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cs_faq0_panel",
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
                      node: "cs_faq0_q",
                      element: HEADING,
                      data: {
                        text: "How long does refinishing take?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "cs_faq0_a",
                      element: PARAGRAPH,
                      data: {
                        text: "Most projects run 3–5 days end to end. Sanding day one, stain day two if applicable, then 2–3 coats of polyurethane over the next few days with cure time between coats.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "cs_faq_g_r0c1",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cs_faq1_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Do you really travel to NH, RI, and Maine?",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "cs_faq1_q",
                      element: HEADING,
                      data: {
                        text: "Do you really travel to NH, RI, and Maine?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "cs_faq1_a",
                      element: PARAGRAPH,
                      data: {
                        text: "Yes — we cover all four New England states. For projects outside the Greater Boston area we typically batch travel days and provide on-site sleeping arrangements for the crew on multi-day jobs.",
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
          node: "cs_faq_g_r1",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-5xl mx-auto mb-4" },
          elements: [
            {
              node: "cs_faq_g_r1c0",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cs_faq2_panel",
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
                      node: "cs_faq2_q",
                      element: HEADING,
                      data: {
                        text: "Is the sanding really dustless?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "cs_faq2_a",
                      element: PARAGRAPH,
                      data: {
                        text: "99% dust-capture system that vents into a HEPA-filtered vacuum outside your home. Some fine residue is unavoidable, but the difference vs. traditional sanding is night and day.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "cs_faq_g_r1c1",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cs_faq3_panel",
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
                      node: "cs_faq3_q",
                      element: HEADING,
                      data: {
                        text: "Water-based or oil-based polyurethane?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "cs_faq3_a",
                      element: PARAGRAPH,
                      data: {
                        text: "Default is water-based — zero-VOC, faster cure, stays clear over decades. Oil-based available on request for that warm amber tone some clients prefer; longer cure times though.",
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
          node: "cs_faq_g_r2",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-5xl mx-auto mb-4" },
          elements: [
            {
              node: "cs_faq_g_r2c0",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cs_faq4_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "How long until we can walk on them?",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "cs_faq4_q",
                      element: HEADING,
                      data: {
                        text: "How long until we can walk on them?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "cs_faq4_a",
                      element: PARAGRAPH,
                      data: {
                        text: "Light foot traffic in socks at 24 hours. Furniture back at 48–72 hours. Area rugs after 7 days. Full cure at 14–30 days depending on finish.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "cs_faq_g_r2c1",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cs_faq5_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Do you handle historic / wide-plank floors?",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "cs_faq5_q",
                      element: HEADING,
                      data: {
                        text: "Do you handle historic / wide-plank floors?",
                        class: "mb-2 font-bold text-base",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "cs_faq5_a",
                      element: PARAGRAPH,
                      data: {
                        text: "Yes — Boston brownstones, century-old wide-plank pine, parquet patterns. We adjust technique and equipment to match the floor, not the other way around.",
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
      node: "cs_cta",
      element: SECTION,
      data: { label: "FinalCta", class: "py-20 px-4" },
      elements: [
        {
          node: "cs_cta_panel",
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
              node: "cs_cta_eye",
              element: HEADING,
              data: {
                text: "FREE IN-HOME ESTIMATES",
                class: "text-[#D9A86C] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cs_cta_title",
              element: HEADING,
              data: {
                text: "Let's Plan Your Floors",
                class: "mb-4 font-bold !text-white text-center",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "cs_cta_p",
              element: PARAGRAPH,
              data: {
                text: "Free in-home consultation and written estimate anywhere in MA, NH, RI, or Maine. Honest answers, fair pricing, and craftsmanship that lasts.",
                class: "text-lg mb-8 max-w-2xl mx-auto",
              },
            },
            {
              node: "cs_cta_btns",
              element: ROW,
              data: { class: "w-full max-w-lg mx-auto gap-4 justify-center", layout: "[50,50]", spacing: 2 },
              elements: [
                {
                  node: "cs_cta_btns_c0",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "cs_cta_btns_b0",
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
                  node: "cs_cta_btns_c1",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "cs_cta_btns_b1",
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
  seo: "{\"title\":\"Hardwood Floor Services | Couple Hardwood Floors\",\"description\":\"Hardwood and luxury vinyl installation, dustless sanding, refinishing, custom staining, stairs and floor repair across MA, NH, RI and Maine.\",\"image\":\"https://images.unsplash.com/photo-1724026502211-ff953e813194?auto=format&fit=crop&w=1200&h=630&q=80\"}",
});
