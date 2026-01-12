const generateCustomer = (id) => {
  const names = [
    "John Doe",
    "Jane Smith",
    "Michael Johnson",
    "Sarah Wilson",
    "Robert Brown",
    "Emily Davis",
    "William Taylor",
    "Elizabeth Anderson",
    "James Thomas",
    "Jennifer Jackson",
  ];
  const emails = [
    "example1@mail.com",
    "example2@mail.com",
    "example3@mail.com",
    "example4@mail.com",
    "example5@mail.com",
    "example6@mail.com",
    "example7@mail.com",
    "example8@mail.com",
  ];
  const users = ["Admin User", "John Manager", "Sarah Lead", "Mike Supervisor"];

  const randomName = names[Math.floor(Math.random() * names.length)];
  const randomEmail = emails[Math.floor(Math.random() * emails.length)];
  const randomUser = users[Math.floor(Math.random() *users.length)];
  const randomScore = Math.floor(Math.random() *100) + 1;
  const randomDate = new Date(
    Date.now() - Math.floor(Math.random() *30 * 24 * 60 *60 * 1000)
  );

  return {
    id,
    name: randomName,
    phone: `+1 (${Math.floor(Math.random() *900) + 100}) ${
      Math.floor(Math.random() * 900) + 100
    }-${Math.floor(Math.random() *9000) + 1000}`,
    email: randomEmail,
    score: randomScore,
    lastMessageAt: randomDate.toISOString(),
    addedBy: randomUser,
    avatar: ``,
  };
};

// Generate an array of customer records
const generateCustomers = (count = 1_000_000) => {
  console.time("Generating customers");
  const customers = Array.from({ length: count }, (_, index) =>
    generateCustomer(index + 1)
  );
  console.timeEnd("Generating customers");
  return customers;
};


let customerData = null;

export const getCustomers = () => {
  if (!customerData) {
    customerData = generateCustomers();
  }
  return customerData;
};


export const searchCustomers = (query, customers) => {
  const searchTerm = query.toLowerCase().trim();
  if (!searchTerm) return customers;

  return customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm) ||
      customer.email.toLowerCase().includes(searchTerm) ||
      customer.phone.includes(searchTerm)
  );
};

export const sortCustomers = (customers, field, direction = "asc") => {
  const sorted = [...customers].sort((a, b) => {
    let valueA = a[field];
    let valueB = b[field];

    if (field === "lastMessageAt") {
      valueA = new Date(valueA).getTime();
      valueB = new Date(valueB).getTime();
    }

    
    if (typeof valueA === "string") {
      return direction === "asc"
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    }
    return direction === "asc" ? valueA - valueB : valueB - valueA;
  });

  return sorted;
};

// Get paginated subset of customers
export const paginateCustomers = (customers, startIndex, count = 30) => {
  return customers.slice(startIndex, startIndex + count);
};
