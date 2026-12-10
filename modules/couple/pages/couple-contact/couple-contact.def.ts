// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Couple Contact",
  module: "couple",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "cc_hero",
      element: BANNER,
      data: {
        text: "Let's Talk About Your Flooring Project",
        class: "bg-black/20 min-h-[42vh] py-12 md:py-20 px-4 md:px-8",
        background_image: [
          {
            name: "living_blue.jpg",
            type: "image",
            src: "https://images.unsplash.com/photo-1666871525829-a71efce76005?auto=format&fit=crop&w=2000&q=80",
          },
        ],
        background_color: "{\"r\":0,\"g\":0,\"b\":0,\"a\":0.45}",
        background_blend_mode: "Multiply",
        full_height: 0,
      },
      elements: [
        {
          node: "cc_hero_inner",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#3B2416]/55 backdrop-blur-sm border border-white/20 shadow-xl text-white [&_p]:!text-[#FAF6F0] [&_p]:!text-center w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center",
          },
          elements: [
            {
              node: "cc_hero_eye",
              element: HEADING,
              data: {
                text: "CONTACT",
                class: "text-[#D9A86C] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cc_hero_title",
              element: HEADING,
              data: {
                text: "Let's Talk About Your Floors",
                class: "mb-4 font-bold !text-white text-center leading-tight",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "cc_hero_intro",
              element: PARAGRAPH,
              data: {
                text: "Send us a message, book a free in-home estimate, or just give us a call — whichever is easiest for you.",
                class: "text-base md:text-lg max-w-2xl mx-auto mb-6",
              },
            },
            {
              node: "cc_hero_btns",
              element: ROW,
              data: { layout: "[50,50]", spacing: 2, class: "w-full max-w-lg mx-auto gap-4 justify-center" },
              elements: [
                {
                  node: "cc_hero_c0",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "cc_hero_call",
                      element: LINK,
                      data: {
                        label: "Call (857) 253-1930",
                        to: "tel:+18572531930",
                        variant: "primary",
                        class: "inline-flex w-full items-center justify-center gap-2 bg-[#FAF6F0] !text-[#3B2416] hover:bg-white px-6 py-3 rounded-lg font-semibold transition-colors",
                      },
                    },
                  ],
                },
                {
                  node: "cc_hero_c1",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "cc_hero_mail",
                      element: LINK,
                      data: {
                        label: "Email Us",
                        to: "mailto:info@couplehardwoodfloors.com",
                        variant: "secondary",
                        class: "inline-flex w-full items-center justify-center gap-2 border border-[#FAF6F0] !text-[#FAF6F0] !bg-white/10 hover:!bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg font-semibold transition-colors",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "cc_hero_trust",
              element: PARAGRAPH,
              data: {
                text: "Free estimates · Licensed and insured · We reply within one business day",
                class: "text-sm mt-5 mb-0 opacity-90",
              },
            },
          ],
        },
      ],
    },
    {
      node: "cc_main",
      element: SECTION,
      data: { label: "Contact", class: "py-12 md:py-16 px-4" },
      elements: [
        {
          node: "cc_row",
          element: ROW,
          data: { layout: "[62,38]", spacing: 4, class: "w-full max-w-6xl mx-auto items-start" },
          elements: [
            {
              node: "cc_left",
              element: COL,
              data: { label: "Options" },
              elements: [
                {
                  node: "cc_options_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Options",
                    class: "p-6 md:p-8 rounded-2xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "cc_options_title",
                      element: HEADING,
                      data: { text: "How would you like to start?", class: "mb-1 font-bold", level: "h2", size: "3xl" },
                    },
                    {
                      node: "cc_options_p",
                      element: PARAGRAPH,
                      data: { text: "Choose the option that works best for you.", class: "text-muted-foreground mb-5" },
                    },
                    {
                      node: "cc_tabs",
                      element: TABS,
                      data: {
                        id: "contact_options",
                        class: "!border-0 !p-0 !m-0 [&_[role=tablist]]:w-full [&_[role=tablist]]:grid [&_[role=tablist]]:grid-cols-2 [&_[role=tablist]]:bg-muted [&_[role=tablist]]:rounded-lg [&_[role=tablist]]:p-1 [&_[role=tab]]:w-full [&_[role=tab]]:justify-center",
                      },
                      elements: [
                        {
                          node: "cc_tab_msg",
                          element: TAB,
                          data: { label: "Send a Message", droppable: true, draggable: false },
                          elements: [
                            {
                              node: "cc_tab_msg_p",
                              element: PARAGRAPH,
                              data: {
                                text: "Tell us which rooms, the approximate square footage and what you have in mind. We usually reply within one business day.",
                                class: "text-muted-foreground mt-4 mb-6",
                              },
                            },
                            {
                              node: "contact_form1_el76115320177",
                              element: CONTACT_FORM,
                              data: {
                                animation_duration: 1000,
                                entity: "Contact Form",
                                button_text: "Request My Free Estimate",
                                success_message: "Thank you for contacting Couple Hardwood Floors. We received your message and will get back to you within one business day.",
                              },
                            },
                            {
                              node: "cc_consent_msg",
                              element: MARKDOWN,
                              data: {
                                value: "By sending this form, you agree to our [Privacy Policy](/legal/privacy-policy). We never sell your information.",
                                class: "mt-4 text-xs text-muted-foreground [&_a]:underline",
                              },
                            },
                          ],
                        },
                        {
                          node: "cc_tab_book",
                          element: TAB,
                          data: { label: "Book a Visit", droppable: true, draggable: false },
                          elements: [
                            {
                              node: "cc_tab_book_p",
                              element: PARAGRAPH,
                              data: {
                                text: "Prefer to pick a time yourself? Book a free in-home estimate — we come, measure and leave you a written quote.",
                                class: "text-muted-foreground mt-4 mb-6",
                              },
                            },
                            {
                              node: "cc_booking",
                              element: BOOKING,
                              data: {
                                calendar: "Free Estimates",
                                title: "",
                                description: "Pick how long you need, then a day and time. Times are in our local time (Massachusetts).",
                                button_text: "Book My Appointment",
                                success_message: "Your appointment is confirmed. We'll see you then — reply to the confirmation if you need to change it.",
                              },
                            },
                            {
                              node: "cc_consent_book",
                              element: MARKDOWN,
                              data: {
                                value: "By booking an appointment, you agree to our [Privacy Policy](/legal/privacy-policy). We never sell your information.",
                                class: "mt-4 text-xs text-muted-foreground [&_a]:underline",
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
              node: "cc_right",
              element: COL,
              data: { label: "Details" },
              elements: [
                {
                  node: "cc_details_panel",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    padding: "none",
                    rounded: "none",
                    label: "Details",
                    class: "md:sticky md:top-24 p-6 md:p-8 rounded-2xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "cc_details_h",
                      element: HEADING,
                      data: { text: "Contact Details", class: "mb-3 font-semibold", level: "h3", size: "lg" },
                    },
                    {
                      node: "cc_links",
                      element: CONTACT_LINKS,
                      data: {
                        layout: "list",
                        phone: "+1 (857) 253-1930",
                        email: "info@couplehardwoodfloors.com",
                        address: "Lynn, MA — serving MA, NH, RI and ME",
                        maps_url: "https://www.google.com/maps/search/?api=1&query=Lynn%2C+MA",
                        class: "mb-6",
                      },
                    },
                    {
                      node: "cc_hours_h",
                      element: HEADING,
                      data: { text: "Business Hours", class: "mb-3 font-semibold", level: "h3", size: "lg" },
                    },
                    {
                      node: "cc_hours",
                      element: MARKDOWN,
                      data: {
                        value: `**Monday – Saturday:** 8:00 AM – 4:00 PM<br />
**Sunday:** Closed`,
                        class: "mb-6 text-sm",
                      },
                    },
                    {
                      node: "cc_map_el",
                      element: MAP,
                      data: {
                        address: "Lynn, MA",
                        label: "Couple Hardwood Floors — Lynn, MA",
                        latitude: "42.4668",
                        longitude: "-70.9495",
                        zoom: "12",
                        height: "220",
                        class: "rounded-xl overflow-hidden border border-border mb-6",
                      },
                    },
                    {
                      node: "cc_next_h",
                      element: HEADING,
                      data: { text: "What Happens Next", class: "mb-3 font-semibold", level: "h3", size: "lg" },
                    },
                    {
                      node: "cc_next0",
                      element: DIV,
                      data: { class: "flex gap-3 mb-4 last:mb-0" },
                      elements: [
                        {
                          node: "cc_next0_n",
                          element: DIV,
                          data: {
                            tag: "div",
                            text: "1",
                            class: "shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold",
                          },
                        },
                        {
                          node: "cc_next0_tx",
                          element: DIV,
                          data: { class: "flex flex-col" },
                          elements: [
                            {
                              node: "cc_next0_t",
                              element: PARAGRAPH,
                              data: { text: "We get your request", class: "font-semibold mb-0" },
                            },
                            {
                              node: "cc_next0_d",
                              element: PARAGRAPH,
                              data: {
                                text: "A message or a booked visit — either one reaches us right away.",
                                class: "text-muted-foreground text-sm mb-0",
                              },
                            },
                          ],
                        },
                      ],
                    },
                    {
                      node: "cc_next1",
                      element: DIV,
                      data: { class: "flex gap-3 mb-4 last:mb-0" },
                      elements: [
                        {
                          node: "cc_next1_n",
                          element: DIV,
                          data: {
                            tag: "div",
                            text: "2",
                            class: "shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold",
                          },
                        },
                        {
                          node: "cc_next1_tx",
                          element: DIV,
                          data: { class: "flex flex-col" },
                          elements: [
                            {
                              node: "cc_next1_t",
                              element: PARAGRAPH,
                              data: { text: "We confirm the details", class: "font-semibold mb-0" },
                            },
                            {
                              node: "cc_next1_d",
                              element: PARAGRAPH,
                              data: {
                                text: "We call or email to confirm the visit and answer any questions.",
                                class: "text-muted-foreground text-sm mb-0",
                              },
                            },
                          ],
                        },
                      ],
                    },
                    {
                      node: "cc_next2",
                      element: DIV,
                      data: { class: "flex gap-3 mb-4 last:mb-0" },
                      elements: [
                        {
                          node: "cc_next2_n",
                          element: DIV,
                          data: {
                            tag: "div",
                            text: "3",
                            class: "shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold",
                          },
                        },
                        {
                          node: "cc_next2_tx",
                          element: DIV,
                          data: { class: "flex flex-col" },
                          elements: [
                            {
                              node: "cc_next2_t",
                              element: PARAGRAPH,
                              data: { text: "Free in-home estimate", class: "font-semibold mb-0" },
                            },
                            {
                              node: "cc_next2_d",
                              element: PARAGRAPH,
                              data: {
                                text: "We measure, check the subfloor and leave you a clear written quote.",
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
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Contact Us | Couple Hardwood Floors\",\"description\":\"Call, email or send us a message to schedule a free in-home estimate for hardwood installation, refinishing or repair in New England.\",\"image\":\"https://images.unsplash.com/photo-1666871525829-a71efce76005?auto=format&fit=crop&w=1200&h=630&q=80\"}",
});
