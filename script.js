const registorLink=document.querySelector(".registor-link")
const loginLink=document.querySelector(".login-link")
const registorBox=document.querySelector(".registor-container")
const loginBox=document.querySelector(".login-container")
const app=document.querySelector(".app-container")
const registorForm=document.querySelector("#registor-form")
const username=document.querySelector("#reg-username")
const email=document.querySelector("#reg-email")
const password=document.querySelector("#reg-password")
const registorBtn=document.querySelector(".registor-btn")
const Loginform=document.querySelector("#login-form")
const loginName=document.querySelector("#login-username")
const loginPassword=document.querySelector("#login-password")
const loginBtn=document.querySelector(".login-button")
const fullName=document.querySelector("#user-name")
const currentBalance = document.querySelector("#current-balance");
const incomeHeading = document.querySelector("#total-income");
const expenseHeading = document.querySelector("#total-expense");
const totalTransaction = document.querySelector("#total-transaction");
const transactionModel = document.querySelector("#transaction-model");
const addTransactionBtn = document.querySelector("#addTransactionBtn");
const saveTransaction = document.querySelector(".saveTransaction");
const transactionForm = document.querySelector("#transaction-form");
const dashboard = document.querySelector(".dashboard");
const setting = document.querySelector(".setting");
const dashboardView = document.querySelector(".dashboard-view");
const settingView = document.querySelector(".setting-view");
const naam=document.querySelector("#naam")
const logout=document.querySelector("#logout")
logout.addEventListener("click",function(){
  location.reload()
})

 
registorLink.addEventListener("click", function(){
registorBox.style.display="flex"
loginBox.style.display="none"
})
loginLink.addEventListener("click", function(){
registorBox.style.display="none"
loginBox.style.display="flex"
})


registorBtn.addEventListener("click",function(e){
e.preventDefault()
  let user={
    name:username.value,
    email:email.value,
    password:password.value
  }
  localStorage.setItem("user",JSON.stringify(user))
  app.style.display="flex"
   const userData=JSON.parse(localStorage.getItem("user"))
  fullName.textContent=userData.name
  naam.value=userData.name
  
  registorForm.reset()

})


loginBtn.addEventListener("click",function(e){
  e.preventDefault()
   const userData=JSON.parse(localStorage.getItem("user"))
     fullName.textContent=userData.name
       naam.value=userData.name
  if(userData.name==loginName.value&&userData.password==loginPassword.value){
    app.style.display="flex"
     Loginform.reset()
   
  }
  else{
    console.warn("Invalid Credential")
     Loginform.reset()
  }
  
})

const themetoggleBtn = document.querySelector("#theme-toggle");

themetoggleBtn.addEventListener("click", function () {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);


dashboard.addEventListener("click", function () {
  dashboardView.style.display = "flex";
  settingView.style.display = "none";
  dashboard.style.color = "#1e40af";
  dashboard.classList.toggle("active");
  setting.classList.toggle("active");
});
setting.addEventListener("click", function () {
  settingView.style.display = "flex";
  dashboardView.style.display = "none";
  dashboard.classList.toggle("active");
  setting.classList.toggle("active");
});



const ctx = document.getElementById("cashFlowChart");

const cashFlowChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Income vs Expenses"],
    datasets: [
      {
        label: "Income",
        data: [0],
        backgroundColor: "#166534",
        borderRadius: 6,
      },
      {
        label: "Expenses",
        data: [0],
        backgroundColor: "#991b1b",
        borderRadius: 6,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => value.toLocaleString(),
        },
      },
    },
  },
});



addTransactionBtn.addEventListener("click", openModel)
function openModel(){
transactionModel.style.display = "flex";
  document.body.classList.toggle("no-scroll")
}
const close = document.querySelector(".ri-close-line");
function closeModel() {
  transactionModel.style.display = "none";
  document.body.classList.toggle("no-scroll");
}
close.addEventListener("click", closeModel);



let moneyType = document.querySelector("#moneyType");
let descriptionValue = document.querySelector("#description");
let amountValue = document.querySelector("#amount")
let dateValue = document.querySelector("#date")
let categoryType = document.querySelector("#category");
saveTransaction.addEventListener("click", function (e) {
  e.preventDefault();
let moneyValue = moneyType.options[moneyType.selectedIndex].text;
let categoryValue = categoryType.options[categoryType.selectedIndex].text;


  let data = {
    type: moneyValue,
    category: categoryValue,
    description: descriptionValue.value,
    amount: Number(amountValue.value),
    date: dateValue.value,
  };

  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
  transactions.push(data);

  localStorage.setItem("transactions", JSON.stringify(transactions));
  updateDashboard();
  tableContent();

  transactionForm.reset();
  closeModel();
});
const currency=document.querySelector("#currency")
const saveChanges=document.querySelector(".save-changes")


function updateDashboard() {
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  localStorage.setItem("transactions", JSON.stringify(transactions));
  const totalIncome = transactions
    .filter((elem) => elem.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions
    .filter((elem) => elem.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);

  currentBalance.textContent = `${currency.options[currency.selectedIndex].value} ${totalIncome - totalExpense}`;
  incomeHeading.textContent = `${currency.options[currency.selectedIndex].value} ${totalIncome}`;
  expenseHeading.textContent = `${currency.options[currency.selectedIndex].value} ${totalExpense}`;
  totalTransaction.textContent = transactions.length;
  cashFlowChart.data.datasets[0].data = [totalIncome];
  cashFlowChart.data.datasets[1].data = [totalExpense];
  cashFlowChart.update();
}
updateDashboard();

saveChanges.addEventListener("click",function(e){
  e.preventDefault()
     const user=JSON.parse(localStorage.getItem("user"))
  user.name=naam.value
    localStorage.setItem("user",JSON.stringify(user))
    const userData=JSON.parse(localStorage.getItem("user"))
  updateDashboard();
  tableContent();

       fullName.textContent=userData.name

})
const resetBtn = document.querySelector("#reset");
resetBtn.addEventListener("click", function () {
  if (confirm("This will delete all your transaction data permanently!")) {
    localStorage.removeItem("transactions");
    updateDashboard();
  }
});





function tableContent() {
  const tablebody = document.querySelector(".tablebody");
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  tablebody.innerHTML = "";

  transactions.forEach((element, index) => {
    let row = document.createElement("tr");

    row.innerHTML = `<tr>
                        <td>${element.date}</td>
                        <td>${element.description}</td>
                        <td>${element.category}</td>
                        <td>${currency.options[currency.selectedIndex].value}${element.amount}</td>
                        <td>
                          <button id="edit-btn"><i onclick="editData('${index}')" class="ri-pencil-fill"></i></button>
                          <button id="delete-btn"  onclick="deleteData('${index}')"><i class="ri-delete-bin-7-fill"></i></button>
                        </td>
                      </tr>`;
    tablebody.appendChild(row);
  });
}
tableContent();

function deleteData(index) {
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  // const deleteIndex=transaction.findIndex(element=>element.category===category)
  // console.log(deleteIndex)
  transactions.splice(index, 1);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  tableContent();

  updateDashboard();
}

function filters() {
  const tablebody = document.querySelector(".tablebody");
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  tablebody.innerHTML = "";

  transactions.forEach((element, index) => {
    let row = document.createElement("tr");

    row.innerHTML = `<tr>
                        <td>${element.date}</td>
                        <td>${element.description}</td>
                        <td>${element.category}</td>
                        <td>$ ${element.amount}</td>
                        <td>
                          <button id="edit-btn"><i onclick="editData('${index}')" class="ri-pencil-fill"></i></button>
                          <button id="delete-btn"  onclick="deleteData('${index}')"><i class="ri-delete-bin-7-fill"></i></button>
                        </td>
                      </tr>`;
    tablebody.appendChild(row);
  });
}

function editData(index) {
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
  const item = transactions[index];
  moneyType.value = item.type;
  description.value = item.description;
  amount.value = item.amount;
  date.value = item.date;
  categoryType.value = item.category;
  openModel()
  deleteData(index)
  tableContent()
}


