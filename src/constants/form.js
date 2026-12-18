const inputs = [
  { text: "نام و نام خانوادگی", type: "text", name: "name" },
  { text: "ایمیل", type: "email", name: "email" },
  { text: "شغل", type: "text", name: "job" },
  { text: "تلفن همراه", type: "tel", name: "phone" },
];

const emptyContact = {
  id: "",
  name: "",
  email: "",
  job: "",
  phone: "",
};

export { inputs, emptyContact };
