// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Couple Review",
  module: "couple",
  doc_structure: [
    {
      node: "cr_hero",
      element: BANNER,
      data: {
        text: "What Our Clients Say",
        class: "bg-black/20 min-h-[50vh] py-12 md:py-20 px-4 md:px-8",
        background_image: [
          {
            name: "living_rug.jpg",
            type: "image",
            src: "https://images.unsplash.com/photo-1560185009-5bf9f2849488?auto=format&fit=crop&w=2000&q=80",
          },
        ],
        background_color: "{\"r\":0,\"g\":0,\"b\":0,\"a\":0.45}",
        background_blend_mode: "Multiply",
        full_height: 0,
      },
      elements: [
        {
          node: "cr_hero_inner",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#3B2416]/55 backdrop-blur-sm border border-white/20 shadow-xl text-white [&_p]:!text-[#FAF6F0] [&_p]:!text-center w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center",
          },
          elements: [
            {
              node: "cr_hero_eye",
              element: HEADING,
              data: {
                text: "REVIEWS",
                class: "text-[#D9A86C] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                animation: "fade-down",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cr_hero_title",
              element: HEADING,
              data: {
                text: "What Our Clients Say",
                class: "mb-4 font-bold !text-white text-center leading-tight",
                animation: "fade-up",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "cr_hero_intro",
              element: PARAGRAPH,
              data: {
                text: "Most of our work comes from referrals. Read what homeowners say — and if we worked on your floors, we'd love to hear from you.",
                class: "text-base md:text-lg max-w-3xl mx-auto mb-6",
                animation: "fade-up",
              },
            },
          ],
        },
      ],
    },
    {
      node: "cr_main",
      element: SECTION,
      data: { label: "Main", class: "py-16 px-4" },
      elements: [
        {
          node: "cr_wrap",
          element: DIV,
          data: { class: "w-full max-w-6xl mx-auto" },
          elements: [
            {
              node: "review1_el9240354966",
              element: REVIEW,
              data: { animation_duration: 1000, show_avg: 1, show_form: 1, require_rating: 1, reviews: [] },
            },
          ],
        },
      ],
    },
    {
      node: "cr_cta",
      element: SECTION,
      data: { label: "FinalCta", class: "py-20 px-4" },
      elements: [
        {
          node: "cr_cta_panel",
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
              node: "cr_cta_eye",
              element: HEADING,
              data: {
                text: "FREE IN-HOME ESTIMATES",
                class: "text-[#D9A86C] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cr_cta_title",
              element: HEADING,
              data: {
                text: "Ready To Be Our Next Happy Client?",
                class: "mb-4 font-bold !text-white text-center",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "cr_cta_p",
              element: PARAGRAPH,
              data: {
                text: "Free in-home consultation and written estimate anywhere in MA, NH, RI, or Maine.",
                class: "text-lg mb-8 max-w-2xl mx-auto",
              },
            },
            {
              node: "cr_cta_btns",
              element: ROW,
              data: { class: "w-full max-w-lg mx-auto gap-4 justify-center", layout: "[50,50]", spacing: 2 },
              elements: [
                {
                  node: "cr_cta_btns_c0",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "cr_cta_btns_b0",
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
                  node: "cr_cta_btns_c1",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "cr_cta_btns_b1",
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
  seo: "{\"title\":\"Customer Reviews | Couple Hardwood Floors\",\"description\":\"Read what homeowners say about Couple Hardwood Floors, or share a review of your own hardwood flooring project.\",\"image\":\"https://images.unsplash.com/photo-1560185009-5bf9f2849488?auto=format&fit=crop&w=1200&h=630&q=80\"}",
});
