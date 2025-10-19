// // Ensure you have included Axios in your HTML file as shown previously

// document.getElementById('createCustomer').addEventListener('click', async function() {
//   const shopifyGraphQLEndpoint = 'https://oneal-europe.myshopify.com/api/2024-04/graphql';
//   const storefrontAccessToken = 'f45e65c61d66ef619db022ebe96e3cee';

//   try {
//     // Step 1: Create the customer
//     const createResponse = await axios.post(
//       shopifyGraphQLEndpoint,
//       {
//         query: `
//           mutation {
//             customerCreate(input: { email: "dev@example.com", password: "dummyPassword" }) {
//               customer {
//                 id
//                 email
//               }
//               customerUserErrors {
//                 code
//                 field
//                 message
//               }
//             }
//           }
//         `
//       },
//       {
//         headers: {
//           'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
//           'Content-Type': 'application/json',
//         }
//       }
//     );

//     if (createResponse.data.errors || createResponse.data.data.customerCreate.customerUserErrors.length > 0) {
//       const errors = createResponse.data.errors || createResponse.data.data.customerCreate.customerUserErrors;
//       console.error('Failed to create customer:', errors);
//       alert('Failed to create customer. Please check console for details.');
//       return;
//     }

//     const createdCustomer = createResponse.data.data.customerCreate.customer;
//     console.log('Customer created successfully:', createdCustomer);

//     // Step 2: Update the customer and add tags
//     const customerId = createdCustomer.id;
//     const tags = ["VIP", "Wholesale"]; // Replace with your desired tags

//     const updateResponse = await axios.post(
//       shopifyGraphQLEndpoint,
//       {
//         query: `
//           mutation {
//             customerUpdate(input: { id: "${customerId}", tags: ${JSON.stringify(tags)} }) {
//               customer {
//                 id
//                 email
//                 tags
//               }
//               customerUserErrors {
//                 code
//                 field
//                 message
//               }
//             }
//           }
//         `
//       },
//       {
//         headers: {
//           'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
//           'Content-Type': 'application/json',
//         }
//       }
//     );

//     if (updateResponse.data.errors || updateResponse.data.data.customerUpdate.customerUserErrors.length > 0) {
//       const errors = updateResponse.data.errors || updateResponse.data.data.customerUpdate.customerUserErrors;
//       console.error('Failed to update customer tags:', errors);
//       alert('Failed to update customer tags. Please check console for details.');
//       return;
//     }

//     const updatedCustomer = updateResponse.data.data.customerUpdate.customer;
//     console.log('Tags added to customer successfully:', updatedCustomer);

//     alert('Customer created and tags added successfully!');
//   } catch (error) {
//     console.error('Error creating customer:', error);
//     alert('Failed to create customer. Please check console for details.');
//   }
// });