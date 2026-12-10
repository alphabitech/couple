// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Couple Galery",
  module: "couple",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "cg_hero",
      element: BANNER,
      data: {
        text: "Our Work In Pictures",
        class: "bg-black/20 min-h-[50vh] py-12 md:py-20 px-4 md:px-8",
        background_image: [
          {
            name: "parquet_lux.jpg",
            type: "image",
            src: "https://images.unsplash.com/photo-1680773525468-eda783c5bfe7?auto=format&fit=crop&w=2000&q=80",
          },
        ],
        background_color: "{\"r\":0,\"g\":0,\"b\":0,\"a\":0.45}",
        background_blend_mode: "Multiply",
        full_height: 0,
      },
      elements: [
        {
          node: "cg_hero_inner",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#3B2416]/55 backdrop-blur-sm border border-white/20 shadow-xl text-white [&_p]:!text-[#FAF6F0] [&_p]:!text-center w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center",
          },
          elements: [
            {
              node: "cg_hero_eye",
              element: HEADING,
              data: {
                text: "GALLERY",
                class: "text-[#D9A86C] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                animation: "fade-down",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cg_hero_title",
              element: HEADING,
              data: {
                text: "Our Work In Pictures",
                class: "mb-4 font-bold !text-white text-center leading-tight",
                animation: "fade-up",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "cg_hero_intro",
              element: PARAGRAPH,
              data: {
                text: "Installations, refinishes, custom stains and staircases — browse finished floors from across New England.",
                class: "text-base md:text-lg max-w-3xl mx-auto mb-6",
                animation: "fade-up",
              },
            },
          ],
        },
      ],
    },
    {
      node: "cg_main",
      element: SECTION,
      data: { label: "Main", class: "py-16 px-4" },
      elements: [
        {
          node: "cg_wrap",
          element: DIV,
          data: { class: "w-full max-w-6xl mx-auto" },
          elements: [
            {
              node: "gallery1_el4381946487",
              element: GALLERY,
              data: {
                page_size: "4",
                source: "Server",
                animation_duration: 1000,
                view_mode: "grid",
                lightbox: 1,
                grid_layout: "masonry",
                quilt_row_height: "9rem",
                cell_aspect_ratio: "100%",
                _cookie_index: "1",
                images: {
                  isNew: true,
                  Entity: {
                    name: "File Manager",
                    module: "core",
                    doc_structure: "[{\"node\":\"kpx1o62o4v\",\"element\":\"row\",\"data\":{\"label\":\"Row2\",\"name\":\"row2_el1206162377947\",\"id\":\"row2_el1206162377947\",\"layout\":\"[50,50]\"},\"elements\":[{\"node\":\"ktdytzjgvu\",\"element\":\"col\",\"data\":{\"name\":\"col1_el812675889216\",\"id\":\"col1_el812675889216\",\"label\":\"Col1\"},\"elements\":[{\"node\":\"k5ub9vdqdg\",\"element\":\"input\",\"data\":{\"label\":\"Name\",\"name\":\"name\",\"id\":\"input557_el745916358795\",\"required\":1,\"unique\":1,\"set_only_time\":1,\"in_list_view\":1,\"searchable\":1,\"type\":\"VARCHAR\"}}]},{\"node\":\"klcgydrj3a\",\"element\":\"col\",\"data\":{\"name\":\"col2_el249959588423\",\"id\":\"col2_el249959588423\",\"label\":\"Col2\"},\"elements\":[{\"node\":\"kmlkwuwmd2\",\"element\":\"input\",\"data\":{\"label\":\"Ext\",\"name\":\"extention\",\"in_list_view\":1,\"searchable\":1,\"disabled\":1}}]}]},{\"node\":\"kbmx0mevbp\",\"element\":\"row\",\"data\":{\"label\":\"Row1\",\"name\":\"row1_el21074564110\",\"id\":\"row1_el21074564110\",\"layout\":\"[50,50]\"},\"elements\":[{\"node\":\"kp5je3ohb1\",\"element\":\"col\",\"data\":{\"name\":\"col3_el378315779568\",\"id\":\"col3_el378315779568\"},\"elements\":[{\"node\":\"kgkn1fxmam\",\"element\":\"input\",\"data\":{\"label\":\"SIze\",\"name\":\"size\",\"id\":\"input627_el99934114983\",\"in_list_view\":1,\"format\":\"Decimal\",\"disabled\":1}}]},{\"node\":\"k6omzxho0x\",\"element\":\"col\",\"data\":{\"name\":\"col4_el19504853093\",\"id\":\"col4_el19504853093\",\"label\":\"Col4\"},\"elements\":[{\"node\":\"kftfll8dp9\",\"element\":\"input\",\"data\":{\"label\":\"Type\",\"name\":\"type\",\"id\":\"input5_el639114963101\",\"in_list_view\":1,\"disabled\":1}},{\"node\":\"select4_el162269148793\",\"element\":\"select\",\"data\":{\"label\":\"Visible\",\"name\":\"visible\",\"id\":\"select5_el46636053461\",\"searchable\":1,\"options\":\"public\\nprivate\",\"disabled\":1}}]}]},{\"node\":\"kk8caee8vm\",\"element\":\"row\",\"data\":{\"label\":\"Row3\",\"name\":\"row3_el615737832855\",\"id\":\"row3_el615737832855\",\"layout\":\"[50,50]\"},\"elements\":[{\"node\":\"kjnb5br8o7\",\"element\":\"col\",\"data\":{\"name\":\"col5_el123960300513\",\"id\":\"col5_el123960300513\",\"label\":\"Col5\"}},{\"node\":\"kznsftm5oi\",\"element\":\"col\",\"data\":{\"name\":\"col1_el299189221798\",\"id\":\"col1_el299189221798\",\"label\":\"Col1\"},\"elements\":[{\"node\":\"kcvdug7p38\",\"element\":\"select\",\"data\":{\"label\":\"App\",\"name\":\"app\",\"in_list_view\":1,\"searchable\":1,\"options\":\"App\",\"disabled\":1}}]}]},{\"node\":\"krdlxkkvo5\",\"element\":\"file_input\",\"data\":{\"label\":\"File\",\"name\":\"file_ref\"}},{\"node\":\"kstoragerow001\",\"element\":\"row\",\"data\":{\"name\":\"storage_meta_row\",\"label\":\"Storage\",\"layout\":\"[100]\",\"hidden\":1},\"elements\":[{\"node\":\"kstoragecol01\",\"element\":\"col\",\"data\":{\"name\":\"storage_col_main\"},\"elements\":[{\"node\":\"kstoragedrv\",\"element\":\"input\",\"data\":{\"label\":\"Storage Driver\",\"name\":\"storage_driver\",\"default_value\":\"local\",\"hidden\":1,\"disabled\":1}},{\"node\":\"kstorageextid\",\"element\":\"input\",\"data\":{\"label\":\"External ID\",\"name\":\"external_id\",\"hidden\":1,\"disabled\":1}},{\"node\":\"kstorageexturl\",\"element\":\"input\",\"data\":{\"label\":\"External URL\",\"name\":\"external_url\",\"hidden\":1,\"disabled\":1}}]}]}]",
                    is_single: 0,
                    enable_history: 0,
                    enable_comments: 0,
                    require_login_to_comment: 0,
                  },
                  data: { storage_driver: "local" },
                  spacing: { spacing: 1, col_padding: "p-2", col_margin: "" },
                  labels: [
                    "Name",
                    "Ext",
                    "SIze",
                    "Type",
                    "App",
                  ],
                  fields: [
                    "name",
                    "extention",
                    "size",
                    "type",
                    "app",
                  ],
                  rows: [
                    {
                      name: "Boston-kitchen-remodel-cost-guidee.webp",
                      created_at: "2026-05-20T22:33:38.261Z",
                      extention: "webp",
                      size: "",
                      type: "image",
                      app: "couple",
                      storage_driver: "reference",
                      external_id: "https://sweeten.com/wp-content/uploads/2022/03/Boston-kitchen-remodel-cost-guidee.webp",
                      external_url: "https://sweeten.com/wp-content/uploads/2022/03/Boston-kitchen-remodel-cost-guidee.webp",
                      src: "https://sweeten.com/wp-content/uploads/2022/03/Boston-kitchen-remodel-cost-guidee.webp",
                      previewSrc: "https://sweeten.com/wp-content/uploads/2022/03/Boston-kitchen-remodel-cost-guidee.webp",
                    },
                    {
                      name: "Harvest_Trail_RS.jpg",
                      created_at: "2026-06-09T01:33:54.959Z",
                      extention: "jpg",
                      size: "",
                      type: "image",
                      app: "couple",
                      storage_driver: "reference",
                      external_id: "https://www.avalonflooring.com/cdn/shop/files/Harvest_Trail_RS.jpg?v=1751459578&width=2400",
                      external_url: "https://www.avalonflooring.com/cdn/shop/files/Harvest_Trail_RS.jpg?v=1751459578&width=2400",
                      src: "https://www.avalonflooring.com/cdn/shop/files/Harvest_Trail_RS.jpg?v=1751459578&width=2400",
                      previewSrc: "https://www.avalonflooring.com/cdn/shop/files/Harvest_Trail_RS.jpg?v=1751459578&width=2400",
                    },
                    {
                      name: "IMG_3092.JPEG",
                      created_at: "2026-05-21T01:14:21.182Z",
                      extention: "jpeg",
                      size: 653189,
                      type: "image",
                      app: "couple",
                      storage_driver: "cloudinary",
                      external_id: "loopar/couple/couple/public/IMG_3092_l6nkan",
                      external_url: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1779326060/loopar/couple/couple/public/IMG_3092_l6nkan.jpg",
                      src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1779326060/loopar/couple/couple/public/IMG_3092_l6nkan.jpg",
                      previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1779326060/loopar/couple/couple/public/IMG_3092_l6nkan.jpg",
                    },
                    {
                      name: "IMG_3094.JPEG",
                      created_at: "2026-05-21T01:38:56.423Z",
                      extention: "jpeg",
                      size: 640950,
                      type: "image",
                      app: "couple",
                      storage_driver: "cloudinary",
                      external_id: "loopar/couple/couple/public/IMG_3094_xdl7cl",
                      external_url: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1779327536/loopar/couple/couple/public/IMG_3094_xdl7cl.jpg",
                      src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1779327536/loopar/couple/couple/public/IMG_3094_xdl7cl.jpg",
                      previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1779327536/loopar/couple/couple/public/IMG_3094_xdl7cl.jpg",
                    },
                  ],
                  pagination: {
                    page: 1,
                    pageSize: "4",
                    totalPages: 4,
                    totalRecords: 15,
                    sortBy: "id",
                    sortOrder: "asc",
                    __ENTITY__: "File Manager",
                  },
                  q: { visible: "public" },
                },
              },
              elements: [
                {
                  node: "_r_1_1",
                  element: IMAGE,
                  data: {
                    animation_duration: 1000,
                    background_image: [
                      {
                        name: "Harvest_Trail_RS.jpg",
                        created_at: "2026-06-09T01:33:54.959Z",
                        extention: "jpg",
                        type: "image",
                        app: "couple",
                        storage_driver: "reference",
                        external_id: "https://www.avalonflooring.com/cdn/shop/files/Harvest_Trail_RS.jpg?v=1751459578&width=2400",
                        external_url: "https://www.avalonflooring.com/cdn/shop/files/Harvest_Trail_RS.jpg?v=1751459578&width=2400",
                        src: "https://www.avalonflooring.com/cdn/shop/files/Harvest_Trail_RS.jpg?v=1751459578&width=2400",
                        previewSrc: "https://www.avalonflooring.com/cdn/shop/files/Harvest_Trail_RS.jpg?v=1751459578&width=2400",
                      },
                    ],
                  },
                },
                {
                  node: "_r_1_2",
                  element: IMAGE,
                  data: {
                    animation_duration: 1000,
                    background_image: [
                      {
                        name: "Sawmill-Hickory-Natural-3-4-x-4-3-4--Wire-Brushed-Solid-Hardwood-Flooring---23-sqft-ctn-Elk-Mountain-1655230328.jpg",
                        created_at: "2026-05-19T03:29:35.675Z",
                        extention: "jpg",
                        type: "image",
                        app: "couple",
                        storage_driver: "reference",
                        external_id: "https://weshipfloors.com/cdn/shop/products/Sawmill-Hickory-Natural-3-4-x-4-3-4--Wire-Brushed-Solid-Hardwood-Flooring---23-sqft-ctn-Elk-Mountain-1655230328.jpg",
                        external_url: "https://weshipfloors.com/cdn/shop/products/Sawmill-Hickory-Natural-3-4-x-4-3-4--Wire-Brushed-Solid-Hardwood-Flooring---23-sqft-ctn-Elk-Mountain-1655230328.jpg",
                        src: "https://weshipfloors.com/cdn/shop/products/Sawmill-Hickory-Natural-3-4-x-4-3-4--Wire-Brushed-Solid-Hardwood-Flooring---23-sqft-ctn-Elk-Mountain-1655230328.jpg",
                        previewSrc: "https://weshipfloors.com/cdn/shop/products/Sawmill-Hickory-Natural-3-4-x-4-3-4--Wire-Brushed-Solid-Hardwood-Flooring---23-sqft-ctn-Elk-Mountain-1655230328.jpg",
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
      node: "cg_cta",
      element: SECTION,
      data: { label: "FinalCta", class: "py-20 px-4" },
      elements: [
        {
          node: "cg_cta_panel",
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
              node: "cg_cta_eye",
              element: HEADING,
              data: {
                text: "FREE IN-HOME ESTIMATES",
                class: "text-[#D9A86C] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "cg_cta_title",
              element: HEADING,
              data: {
                text: "Like What You See?",
                class: "mb-4 font-bold !text-white text-center",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "cg_cta_p",
              element: PARAGRAPH,
              data: {
                text: "Tell us about your space and we'll help you choose the species, stain and finish.",
                class: "text-lg mb-8 max-w-2xl mx-auto",
              },
            },
            {
              node: "cg_cta_btns",
              element: ROW,
              data: { class: "w-full max-w-lg mx-auto gap-4 justify-center", layout: "[50,50]", spacing: 2 },
              elements: [
                {
                  node: "cg_cta_btns_c0",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "cg_cta_btns_b0",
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
                  node: "cg_cta_btns_c1",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "cg_cta_btns_b1",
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
  seo: "{\"title\":\"Hardwood Floor Gallery | Couple Hardwood Floors\",\"description\":\"Browse photos of hardwood installations, refinished floors, custom stains and staircases by Couple Hardwood Floors.\",\"image\":\"https://images.unsplash.com/photo-1680773525468-eda783c5bfe7?auto=format&fit=crop&w=1200&h=630&q=80\"}",
});
