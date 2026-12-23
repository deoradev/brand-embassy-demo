/* Brand Embassy: product data. THE ONE PLACE FOR PRODUCTS AND PRICES.
   Source: brandembassy.in product pages, read 23 Dec 2026.
   Change a price here and it updates on every page (no rebuild needed).
   Add or remove a product here, then run `node build.mjs` once.

   SHOPIFY PORT: delete this file and loop `collection.products`.
   handle -> product.handle | name -> product.title | price -> product.price
   colours[].photos -> variant media | colours[].soldOut -> variant.available == false */
(function (root) {
  var IMG = "https://cdn.shopify.com/s/files/1/1001/3861/5148/files/";
  var SIZES = [6, 7, 8, 9, 10];

  var PRODUCTS = [
    { id: "ad-cloud-foam", name: "AD CLOUD FOAM", kind: "Comfort Shoes", type: "casual", price: 2599, best: true,
      about: "Light, soft cushioning and breathable materials for running, training or everyday wear.",
      url: "https://brandembassy.in/products/adidas-cloud-foam", sizes: SIZES, colours: [
        { name: "Silver Black", soldOut: [], photos: ["1_9548cef2-822c-4697-985a-d0c8576d945e.png", "2_72f7db51-bc59-4642-86a7-a2e01caab711.jpg", "3_a4f4ff0b-1cac-4d98-93b2-a8f411a0ed01.jpg", "4_3ac0378c-fd39-4354-816d-4ab6d14821c4.jpg", "5_5ac0ebf7-c383-457e-bbdc-63e27b1125ac.jpg"] },
        { name: "White Blue", soldOut: [], photos: ["1_00bdb28f-530d-4600-9fb8-4c7fe705da89.png", "2_e39aac51-71bc-4ec1-acf4-fabb17e2f383.jpg", "3_e1eee36f-690f-49ef-ab04-d261c34fb592.jpg", "4_5da2086d-faa7-4728-b283-b5c226cab6b5.jpg", "5_c766b0cd-bcd3-40b3-a259-e74438448504.jpg"] },
        { name: "White Silver", soldOut: [], photos: ["1_6f34bb09-f2fa-4c70-a9f1-f36c7ecd45d9.png", "2_5a5fdfba-f18e-4fa4-8a33-f2fe7358aba9.jpg", "3_68e2683b-64e9-4d1f-a22e-bdcedc2a5a78.jpg", "4_dafb85d1-d5a1-417d-8f89-5bb6fdbba920.jpg", "5_41841dec-4bbc-49b5-9a2e-8f7c09a3c1d8.jpg"] },
        { name: "Black", soldOut: [], photos: ["1_7572398f-bee3-4395-88cc-0a15bc4127d6.jpg", "2_5fa5c250-6a9c-42bf-ba97-9497f2694cb1.jpg", "3_4c590da5-66ae-4fea-bed2-94c631269f02.jpg", "4_2b9fb8dc-4e13-4f8a-9c70-91d4a33a9ec9.jpg", "5_90d32984-8eb0-4038-b665-d16be689ae99.jpg"] },
        { name: "Light Blue", soldOut: [], photos: ["1_499c0f81-ce5b-49a9-84b4-a5069556445f.png", "2_a5fa1d57-afe4-4e28-8b34-1702f2aab414.jpg", "3_47414432-c57c-4270-8cb4-3c8bd1447d33.jpg", "4_b031c288-63bf-433e-b7fe-24f5658c9ca0.jpg", "5_c454e342-f2a7-4343-8cbf-91f9d5645a48.jpg"] } ] },

    { id: "ad-imported", name: "AD IMPORTED", kind: "Casual Shoes", type: "casual", price: 2099, best: true,
      about: "Soft cushioning and breathable materials for comfort that lasts all day.",
      url: "https://brandembassy.in/products/adidas-imported", sizes: SIZES, colours: [
        { name: "Grey", soldOut: [], photos: ["1_9124c46c-4c3d-497c-8ea1-5d39a39f182b.png", "2_fd63437d-43b8-436c-8a4a-e63d9b162b5c.jpg", "4_9e00e889-5de1-4e6e-b082-be5670db9056.jpg", "3_d26372b5-3934-45a5-b4ad-3d371ba91e8b.jpg", "5_51894e59-abb1-458b-aa80-1eb980a1c389.jpg"] },
        { name: "Silver Orange", soldOut: [], photos: ["1_496bb29f-3b85-4f5a-b453-7342725ef407.png", "2_ef3463af-9d99-4d4f-b3b9-eff433bb9449.jpg", "4_e8aefbba-ab99-4664-9a7b-c104e7d74bb3.jpg", "5_e8a1bbff-6435-4970-81b4-bbfd77b6e42a.jpg", "3_872e61a4-3e6b-4f18-8aa4-e2bc08daac79.jpg"] } ] },

    { id: "ad-xplr-haddi", name: "AD XPLR HADDI", kind: "Sports Shoes", type: "sports", price: 2599, best: true,
      about: "Street style with springy cushioning and a build made to last. Comfortable all day.",
      url: "https://brandembassy.in/products/adidas-xplr-haddi", sizes: SIZES, colours: [
        { name: "White", soldOut: [], photos: ["1_32ad970d-08ad-4342-b456-b4e349087a51.png", "3_36722ff6-aa53-427d-86da-5c9942adb75a.jpg", "4_4c763c6c-15e2-4f59-abb6-57f4076d67d5.jpg", "2_36b48fbe-d546-44c8-911c-a51c8714553c.jpg", "5_603e23f1-6cac-4850-a527-fc371441436b.jpg"] },
        { name: "Silver", soldOut: [], photos: ["1_7293b323-3032-4297-92c3-7daf5fa42b7b.png", "3_a9afd91d-f949-4624-aec4-2f06beb1fddf.jpg", "4_79dfdb90-7ef9-4cb4-b37a-ff5472eafe5a.jpg", "2_04159dc0-e093-48f0-aa22-96327a0c8a4c.jpg", "5_c48d9acd-9d59-458a-b50b-6e1336f6a612.jpg"] },
        { name: "Grey", soldOut: [], photos: ["1_83fbfb92-1d62-483e-b9bc-e1697543363d.jpg", "3_74845724-66cd-4e33-957b-180424ed9e18.jpg", "4_a7dd8c82-2627-4cf3-a6a4-d9645200a91d.jpg", "2_6f8ad77f-1719-4dc1-a30f-1eb30808ffe1.jpg", "5_3b3c9577-1418-4fe6-889d-3298e8916a09.jpg"] } ] },

    { id: "lv-boots", name: "LV BOOTS", kind: "Boots", type: "boots", price: 2599, best: true,
      about: "Boots that work with casual or formal outfits. Comfortable, with a look that lasts.",
      url: "https://brandembassy.in/products/louis-vuitton-boots", sizes: SIZES, colours: [
        { name: "Black", soldOut: [], photos: ["1_4be93710-6eff-4b01-9095-6644f4f62ed0.png", "2_1b6298a6-82f2-4f1f-a3bc-18300fdc4412.jpg", "3_858f7c3f-37f6-4776-bda5-75d286e01142.jpg", "4_affb6dc9-6f18-4e27-ac3c-2d79ca02ee54.jpg", "5_3a48f479-eaff-41eb-ba10-6ecea320360a.jpg", "6_4601dc25-0fd2-4f90-8906-d56455abbfb4.jpg"] },
        { name: "Tan Orange", soldOut: [], photos: ["1_f54dab00-ea5b-43e3-ae4c-0181a23077aa.jpg", "2_63ce54bb-5b9d-4543-9e38-885a82e07c14.jpg", "3_fb609ba2-a7a8-4678-a5ef-788604d49fbc.jpg", "4_ac861831-ed09-43c8-b22b-b8c4bdb846e6.jpg", "5_7b83c9c8-caac-461e-a3c8-f0028c1c9ae2.jpg", "6_99e67012-1f31-42c4-bd51-8b84ef5415a4.jpg"] } ] },

    { id: "nb-740", name: "NB IMPORTED 740", kind: "Running Shoes", type: "sports", price: 1999, best: true,
      about: "Cushioned and breathable. For running, training and everyday wear.",
      url: "https://brandembassy.in/products/new-balance-imported-740", sizes: SIZES, colours: [
        { name: "Black", soldOut: [], photos: ["1_9cbfa7a7-05d9-4c50-8457-7c0095d690fc.png", "2_8726c883-fd45-486a-9116-4e5bb34c7ad8.jpg", "3_054545d0-ccc0-42c9-ae2f-debbe462e6ae.jpg", "4_bd5e4222-edd7-4986-a957-3460147172e3.jpg", "5_a83728b8-acbc-417d-820d-0722376c45fc.jpg"] },
        { name: "Brown", soldOut: [], photos: ["1_879ffbce-7ef5-423b-bb73-96add0ce7404.png", "2_5bcf5a6c-1eec-4300-aeff-34b8e5c5044c.jpg", "3_91988648-7f88-4134-890a-dee3378b340c.jpg", "4_2649643a-f10e-4f77-b797-b0225d877da1.jpg", "5_4118554c-e1cb-4b77-8cf8-a6bdb7193d0c.jpg"] } ] },

    { id: "nb-993", name: "NB IMPORTED 993", kind: "Sneakers", type: "sneakers", price: 1999, best: true,
      about: "Extra cushioning and breathable materials. For running, training and everyday wear.",
      url: "https://brandembassy.in/products/new-balance-imported", sizes: SIZES, colours: [
        { name: "Black", soldOut: [], photos: ["1_a5998bee-a9b3-4c34-8a54-06d15d12a1fd.png", "2_12a75be9-b6e4-407c-98c1-0319b3b8f563.jpg", "3_7b5e1ace-874d-4393-b41d-55ce093f5aa7.jpg", "4_0808fe4f-700e-494c-bd35-0d66bf83dcc8.jpg", "5_90c51196-2bdd-4991-9c83-16fe3ee9b706.jpg"] },
        { name: "Brown", soldOut: [], photos: ["1_aa54380b-0741-4c1b-b447-fc2254cc0a60.png", "3_83418fa2-a6c9-4fd5-a600-581833739d0a.jpg", "4_04c7a436-bf3a-45ab-bad0-0326be83af1e.jpg", "2_5595f570-d28b-4f25-a98a-702939208395.jpg", "5_f91503aa-c700-4b22-9ee3-6f9771163d78.jpg"] },
        { name: "Green", soldOut: [], photos: ["1_13ee5b7b-00f8-4db7-ab84-4ed740070063.png", "2_222ce369-9f26-4bb6-93fd-622936ded414.jpg", "3_01aeda00-e185-4c5b-9100-e95cae86addb.jpg", "4_aefac1f8-5f9d-41ea-8eb7-f8a6f03d59ca.jpg", "5_4e761e59-ce03-439f-9e77-83f0a05777f3.jpg"] } ] },

    { id: "nb-suede", name: "NB SUEDE", kind: "Sneakers", type: "sneakers", price: 1999, best: false,
      about: "Suede sneaker with a classic shape and a soft, cushioned sole. Casual or smart.",
      url: "https://brandembassy.in/products/new-balance-suede", sizes: SIZES, colours: [
        { name: "Cream", soldOut: [], photos: ["1_01a2fa9f-9f96-4a8c-86d7-65342cfb3ef9.png", "2_f01469f0-2cf9-473c-b461-d286ba2dfc8d.jpg", "3_60d4b518-a8ad-44e6-bfcc-1b4dd4f3c508.jpg", "4_aa22805c-80be-4450-9296-27ae6711e8ae.jpg", "5_11fd17ed-52f9-432b-8a43-6d2817855e43.jpg"] },
        { name: "Olive", soldOut: [], photos: ["1_6975d2a9-95d9-4dbc-a941-4abd2fe1dfbc.png", "2_7f7dbf7a-9edf-45fe-a93f-5523efcdbe13.jpg", "3_605bd208-6dde-4893-8c43-684bcc7b5ad0.jpg", "5_031f2bed-caa5-430f-a383-b6bab96dc4a1.jpg"] },
        { name: "White", soldOut: [], photos: ["1_52d05d4f-30c7-4683-8483-26faf1983f18.png", "2_7c1e233f-a3fc-42fb-b06c-3fa64ebb99c5.jpg", "3_a939756c-f501-4332-914e-da6725b42260.jpg", "4_0cb92af0-47a5-4428-bfb2-589f6b1c925f.jpg", "5_ec7ccf25-c8f3-4ba4-ae0e-5f79c0c077ea.jpg"] } ] },

    { id: "nk-fifa", name: "NK FIFA", kind: "Sports Shoes", type: "sports", price: 1999, best: false,
      about: "Light, with a secure fit and springy cushioning for speed and control.",
      url: "https://brandembassy.in/products/nike-fifa", sizes: SIZES, colours: [
        { name: "Black", soldOut: [], photos: ["1_0ae94847-6814-4a62-9269-f66d8f00823b.png", "2_3cff8b4a-181b-4cff-98a4-1af7d6185381.jpg", "3_d491b8f3-fe14-4093-bc8a-7584e32a0698.jpg", "4_d083bb19-0e86-4c1b-b57f-a0d4cd94e93a.jpg", "5_c2e5a7df-385c-48ae-85a3-f890f4bad203.jpg", "6_48b515de-f411-458f-86a2-682ddf666fc7.jpg"] },
        { name: "White", soldOut: [], photos: ["1_89afe1cd-5d7e-488d-afc6-2b2b28bc1c07.png", "2_e831c66b-48fd-4fe0-b664-088a74bbefd4.jpg", "3_49e06f35-eb24-4f8a-b3ef-a4c7cfa2fde3.jpg", "4_5fe70baf-b294-44a4-8ab0-3c7ba8149983.jpg", "5_0eab8da5-1f60-45c9-81bf-0c177b29ce0d.jpg", "6_ba431abe-446b-41cd-962d-bd21fa3f8642.jpg"] },
        { name: "Brown", soldOut: [], photos: ["1_7d98c9b8-a9c5-4d59-bb2f-fd1894f88136.png", "2_30110da0-cabc-4972-8e1e-2c53464868ae.jpg", "3_9e979a9a-f6e9-4850-9a4c-0786bdd775cc.jpg", "4_d80fe0a6-39f8-46a4-8356-b5e3f1753c61.jpg", "5_a899a2a1-93b1-4685-8757-f6c401d44ef3.jpg", "6_2b290d9b-3f14-4fba-a6ee-b6b7e6649359.jpg"] } ] },

    { id: "nk-flex", name: "NK FLEX", kind: "Running Shoes", type: "sports", price: 2599, best: false,
      about: "A flexible sole that moves with your foot, with springy cushioning.",
      url: "https://brandembassy.in/products/nike-flex", sizes: SIZES, colours: [
        { name: "Black", soldOut: [], photos: ["1_3804ef23-c205-4fea-ac57-48d2fde1f44c.jpg", "2_d30a1a78-08b9-444c-bad1-db9e8620d640.jpg", "3_156591d9-4a10-4c8f-ba80-7395b2c0e957.jpg", "4_8fa42074-33dd-4af5-8feb-faad9cd56be3.jpg", "5_d33b2b90-7273-4607-b707-194ac134106e.jpg", "6_f2453609-5646-42bf-819b-30e756c851d1.jpg"] },
        { name: "Blue", soldOut: [], photos: ["1_cb714c5b-7635-41d0-9263-bb45c7cf8839.jpg", "2_8a5ce6ae-16a4-488d-b697-389eecda1c78.jpg", "3_795c9601-c3a2-4d35-87b0-ce66b919f756.jpg", "4_ef39cad7-ca4b-48c4-afb9-72feb73d35d6.jpg", "5_f5482332-fba2-401e-a5b0-082ea80a6c18.jpg", "6_f4c27fec-67fc-4665-be9a-6cb545ec5f5c.jpg"] },
        { name: "Silver", soldOut: [], photos: ["1_73d3a7b6-a170-43bf-b1dc-86aafa957320.jpg", "2_dcedd907-ea04-4040-9a00-57003c20a8f8.jpg", "3_5cd61d8e-3aa0-4f43-9894-b4342e8a7a11.jpg", "4_df30270d-5554-4ef1-a2ce-ad4b61d8e733.jpg", "5_ca6f3256-18b5-4a2d-a1a7-8ca2e4dbe9f4.jpg", "6_51ac9311-8d99-4a37-a21f-b71c684a5f88.jpg"] } ] },

    { id: "nk-dunk", name: "NK SB DUNK", kind: "Sneakers", type: "sneakers", price: 1999, best: false,
      about: "Skate style. Strong toe, soft middle sole and a rubber outsole that grips.",
      url: "https://brandembassy.in/products/nike-sb", sizes: SIZES, colours: [
        { name: "Black", soldOut: [], photos: ["1.1_a8914f6f-b6bd-486f-9b58-15565af3c3b3.jpg", "2_7be8bef2-6a95-459e-b919-f383ab7612e4.jpg", "3_d62f6fc6-e506-4eb6-a039-004f81563d6b.jpg", "5_3f91ef07-b40b-4813-828e-1418c6c089c4.jpg", "4_9dbc0f80-4736-41d5-9359-f10fb1d9fc2e.jpg"] },
        { name: "Green", soldOut: [], photos: ["1_4913400f-5bba-4014-abe4-969168e031ba.jpg", "2_07444a5a-878e-43b8-a457-8475623aefe0.jpg", "5_aeae230d-0433-403b-9055-7b03e189fc02.jpg", "3_c0014260-4f15-46b9-9392-fa2d3c1829ec.jpg", "4_f60932dc-a98a-4a36-ba9d-17a100e2c652.jpg"] },
        { name: "Brown", soldOut: [], photos: ["1_28d27f03-6a48-42d6-9a3b-ecc5e618ea45.jpg", "2_318ee3c2-e9bb-4857-be07-52327c329342.jpg", "3_1614de26-1fa2-44e3-879e-bc6ac606ce5c.jpg", "5_7d3bfb7c-9579-4733-a680-c1275c94d84b.jpg", "4_f8260a68-2e26-43ba-8f34-1fe199c810c5.jpg"] },
        { name: "Blue", soldOut: [], photos: ["1_d0c32717-5180-462c-9dd4-1c4fa5834c72.jpg", "2_805d9085-80e7-452a-90e4-f24942fad861.jpg", "5_b663141a-204d-4fde-923d-030e4bae7958.jpg", "3_e0f75cab-92be-45ab-b9fa-adfec882c0bb.jpg", "4_776868bf-edcd-40ac-8855-45c9a4388189.jpg"] } ] },

    { id: "p-bmw", name: "P BMW", kind: "Sports Shoes", type: "sports", price: 1999, best: false,
      about: "A low, sporty shape. Comfortable and built to last.",
      url: "https://brandembassy.in/products/puma-bmw", sizes: SIZES, colours: [
        { name: "Black & White", soldOut: [], photos: ["1_3b03e7b0-eaf5-4a4a-a7e2-7c0c42b3e56c.png", "2_d1c975df-a515-4525-9659-ae9990302e4c.jpg", "3_392e86a1-de81-4a1f-908a-dc4b1add7b43.jpg", "4_a2930514-d408-441d-9a2c-50d9bf13fb42.jpg", "5_b9267676-2ea5-466e-9133-1edb763dc845.jpg", "6_3437b5b7-301d-48f4-92a7-ee183762ee0a.jpg"] },
        { name: "All Black", soldOut: [], photos: ["1_d1276aa1-a63a-467d-9332-77023ee8206b.png", "2_19589e52-6813-4877-b6b4-5c568ae5aa96.jpg", "3_2be46d2e-3565-41a2-ae2c-66b3c4545afc.jpg", "4_be4d3e73-6889-4117-bb08-6a0aa0244fba.jpg", "5_b4b48489-2fbd-4fab-a964-cabaaa895387.jpg", "6_53a7261d-5265-4314-b291-fab78bd5935b.jpg"] },
        { name: "All White", soldOut: [], photos: ["1_faf8ac80-e18c-495f-ad3f-ba01038a135e.png", "2_9f8d6bf9-5e55-4d76-9887-9adde92fd692.jpg", "3_cfc93924-ac85-4386-82bf-da2aecccceae.jpg", "5_ce069fbe-7d61-4c1b-a41e-638a3db26efc.jpg", "4_6f0a4787-a19a-4814-bf05-186ada1f68ba.jpg", "6_0a8a9288-12e4-4d45-93b5-3b3469a5168f.jpg"] } ] },

    { id: "rbk-ever", name: "RBK EVER", kind: "Casual Shoes", type: "casual", price: 2599, best: false,
      about: "Cushioned and breathable. For running, training and everyday wear.",
      url: "https://brandembassy.in/products/reebok", sizes: SIZES, colours: [
        { name: "Blue Grey", soldOut: [6], photos: ["1_783bd7d0-e5d6-457a-b749-1cfff4f49bc4.png", "2_fe5b8066-0f9d-4220-a2e8-d206da589af3.jpg", "4_2d524417-ab1b-4bd0-950c-aca2a959fded.jpg", "5_a9222b37-7a2e-4b8c-86f5-8f8075417136.jpg"] },
        { name: "Blue Black", soldOut: [], photos: ["1_faf53b69-4673-4ff6-934d-aa130dda90d0.png", "4_5e6c5283-bf04-4ca6-a4c8-7cb040aaa1a7.jpg", "3_9fb7da5a-a6cc-4db5-a18e-3737027ef1b1.jpg"] },
        { name: "Blue Yellow", soldOut: [], photos: ["1_558bd618-10ed-404d-9224-c068505539d0.png", "2_84764785-af48-4bf4-ba66-30200a276aee.jpg", "3_ec22928d-d529-40e4-b3b8-a1f84318c5e8.jpg", "4_b6e481bf-01a0-49c7-83cb-3d5f731002de.jpg", "5_e1c51bc0-4dbd-46e7-b6bb-6cc65d8aacfb.jpg"] } ] },

    { id: "skechs-imported", name: "SKECHS IMPORTED", kind: "Comfort Shoes", type: "casual", price: 1999, best: false,
      about: "Soft cushioning and breathable materials. For the gym, errands or a long day on your feet.",
      url: "https://brandembassy.in/products/skechers-imported", sizes: SIZES, colours: [
        { name: "All Black", soldOut: [], photos: ["1_1b23cac7-87bf-4c8a-ad99-c1776a3ecca8.jpg", "2_0cc25937-1535-48c3-937f-4877260d80f9.jpg", "3_4f28c4fc-4035-4050-bcbc-6c24dedddea4.jpg", "4_a24d8186-1c9e-40ee-8b59-3085cecaa9d3.jpg", "5_42c62d93-747d-4a87-a534-ebaba54cada2.jpg"] },
        { name: "Cream Tan", soldOut: [], photos: ["1_50515d2f-a414-44c9-8327-bb376b9df5c5.jpg", "2_dbd31b70-a56c-4426-a10f-0e86e0554ce7.jpg", "3_6e0aad03-8de8-4e8b-9309-f7d635c64539.jpg", "4_0909ef9b-2762-4041-a35b-90d1d0ee0a1c.jpg", "5_1bf3b44e-cb35-4a94-b5cd-f0324855850f.jpg"] } ] },

    { id: "tnb-boots", name: "TNB BOOTS", kind: "Boots", type: "boots", price: 2599, best: false,
      about: "Tough build, cushioned insole and a sturdy sole. For work, hiking or every day.",
      url: "https://brandembassy.in/products/timberland-boots", sizes: SIZES, colours: [
        { name: "Black", soldOut: [], photos: ["boot.png", "2_be8dd5e7-6312-42d3-a048-ab81ff1e0c5c.jpg", "3_1a78f688-d437-44b8-8886-084ee4dab79f.jpg", "4.jpg", "5.jpg"] },
        { name: "Brown", soldOut: [], photos: ["1_597aab5b-d692-4047-9724-01a151fc16bc.jpg", "2_ad13753a-af3c-4866-b457-ff84f6f80dab.jpg", "3_76069d70-efc5-4971-8f0b-d1717b0ebb9b.jpg", "4_168d65fa-e1cd-4ab9-8275-d58b7056ffc4.jpg", "5_6adb8e04-9983-4d8d-b493-e1b9867007fa.jpg"] },
        { name: "Green", soldOut: [], photos: ["1_491a4c20-558a-4e17-9cb2-e35d8ad67797.jpg", "2_55481ef9-2c57-4a90-83d2-252874005177.jpg", "3_47dd38c8-a04b-427c-b86d-eca4049f208d.jpg", "4_ac9f0a5c-86e5-4c57-a58b-5574e270f466.jpg", "5_70c8edbc-23dd-47c7-8283-1323e7d23f94.jpg", "6.jpg"] },
        { name: "Yellow", soldOut: [], photos: ["1_5da09719-f30e-49ac-b49f-6c15c51b9166.jpg", "2_2e2e777e-5a3a-416c-a600-0b951bcfcb04.jpg", "4_8c3076db-5058-4012-a8cb-2b80719fbbd2.jpg", "5_1e20812b-d267-48a7-ab85-940dd9da6ef5.jpg", "6_7bbb7be7-dffa-45fe-b63a-72a1d72725ec.jpg"] } ] }
  ];
  root.BE_IMG = IMG;
  root.BE_PRODUCTS = PRODUCTS;
})(typeof window !== "undefined" ? window : globalThis);
