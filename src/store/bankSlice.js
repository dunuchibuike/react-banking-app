import { createSlice } from '@reduxjs/toolkit'

const generateAccounts = (id) => [
  { id: `acc${id}-1`, name: 'Personal Checking', number: `${1000000000 + id * 123456789}` },
  { id: `acc${id}-2`, name: 'Savings',           number: `${2000000000 + id * 987654321}` },
]

const initialUsers = [
  { id: 1,  name: 'John Doe',       email: 'john@gmail.com',   password: '1234', balance: 500000, accounts: generateAccounts(1),  transactions: [] },
  { id: 2,  name: 'Jane Smith',     email: 'jane@gmail.com',   password: '1234', balance: 500000, accounts: generateAccounts(2),  transactions: [] },
  { id: 3,  name: 'Mike Johnson',   email: 'mike@gmail.com',   password: '1234', balance: 500000, accounts: generateAccounts(3),  transactions: [] },
  { id: 4,  name: 'Sarah Williams', email: 'sarah@gmail.com',  password: '1234', balance: 500000, accounts: generateAccounts(4),  transactions: [] },
  { id: 5,  name: 'David Brown',    email: 'david@gmail.com',  password: '1234', balance: 500000, accounts: generateAccounts(5),  transactions: [] },
  { id: 6,  name: 'Emily Davis',    email: 'emily@gmail.com',  password: '1234', balance: 500000, accounts: generateAccounts(6),  transactions: [] },
  { id: 7,  name: 'Chris Wilson',   email: 'chris@gmail.com',  password: '1234', balance: 500000, accounts: generateAccounts(7),  transactions: [] },
  { id: 8,  name: 'Amanda Taylor',  email: 'amanda@gmail.com', password: '1234', balance: 500000, accounts: generateAccounts(8),  transactions: [] },
  { id: 9,  name: 'James Anderson', email: 'james@gmail.com',  password: '1234', balance: 500000, accounts: generateAccounts(9),  transactions: [] },
  { id: 10, name: 'Lisa Thomas',    email: 'lisa@gmail.com',   password: '1234', balance: 500000, accounts: generateAccounts(10), transactions: [] },
]

const bankSlice = createSlice({
  name: 'bank',
  initialState: {
    users: initialUsers,
  },
  reducers: {
    transfer: (state, action) => {
      const { senderId, recipientEmail, recipientAccountNumber, fromAccount, amount } = action.payload

      const sender    = state.users.find(u => u.id === senderId)
      const recipient = state.users.find(u => u.email === recipientEmail)

      if (!sender || !recipient)       return
      if (sender.id === recipient.id)  return
      if (amount <= 0)                 return
      if (amount > sender.balance)     return

      const timestamp = new Date().toLocaleString()

      sender.balance -= amount
      sender.transactions.unshift({
        type:      'debit',
        amount,
        with:      recipient.name,
        fromAccount,
        toAccount: recipientAccountNumber,
        timestamp,
      })

      recipient.balance += amount
      recipient.transactions.unshift({
        type:      'credit',
        amount,
        with:      sender.name,
        toAccount: recipientAccountNumber,
        timestamp,
      })
    },
  },
})

export const { transfer } = bankSlice.actions
export default bankSlice.reducer