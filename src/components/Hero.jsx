import React, { useState, useContext } from 'react'
import "./css/Hero.css"
import { useSelector, useDispatch } from 'react-redux'
import { transfer } from '../store/bankSlice'
import { AuthContext } from '../context/AuthContext'

const Hero = () => {
  const { currentUser } = useContext(AuthContext)
  const dispatch = useDispatch()

  const users = useSelector(state => state.bank.users)
  const liveUser = users.find(u => u.id === currentUser?.id)

  const [fromAccount, setFromAccount]                     = useState('')
  const [recipientEmail, setRecipientEmail]               = useState('')
  const [recipientAccountNumber, setRecipientAccountNumber] = useState('')
  const [amount, setAmount]                               = useState('')
  const [memo, setMemo]                                   = useState('')
  const [error, setError]                                 = useState('')
  const [success, setSuccess]                             = useState('')

  const handleTransfer = () => {
    setError('')
    setSuccess('')

    const numAmount = parseFloat(amount)

    if (!fromAccount || !recipientEmail || !recipientAccountNumber || !amount) {
      setError('Please fill in all required fields.')
      return
    }

    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Enter a valid amount greater than ₦0.')
      return
    }

    const recipient = users.find(u => u.email === recipientEmail)

    if (!recipient) {
      setError('No user found with that email address.')
      return
    }

    if (recipient.id === currentUser.id) {
      setError('You cannot transfer money to yourself.')
      return
    }

    if (numAmount > liveUser.balance) {
      setError(`Insufficient funds. Your balance is ₦${liveUser.balance.toLocaleString()}.`)
      return
    }

    dispatch(transfer({
      senderId: currentUser.id,
      fromAccount,
      recipientEmail,
      recipientAccountNumber,
      amount: numAmount,
    }))

    setSuccess(`₦${numAmount.toLocaleString()} sent to ${recipient.name} successfully!`)
    setFromAccount('')
    setRecipientEmail('')
    setRecipientAccountNumber('')
    setAmount('')
    setMemo('')
  }

  return (
    <section className='bankHero'>

      <div className='bankHeroLeft'>
        <div className='bankTransferCard'>
          <h2 className='bankTransferTitle'>Transfer Funds</h2>

          {error   && <p className='bankError'>{error}</p>}
          {success && <p className='bankSuccess'>{success}</p>}

          {/* FROM ACCOUNT */}
          <div className='bankFormGroup'>
            <label className='bankLabel'>From Account</label>
            <select
              className='bankSelect'
              value={fromAccount}
              onChange={e => setFromAccount(e.target.value)}
            >
              <option value=''>Select an account</option>
              {liveUser?.accounts?.map(acc => (
                <option key={acc.id} value={acc.id}>
                  {acc.name} (...{acc.number.slice(-4)})
                </option>
              ))}
            </select>
          </div>

          
          <div className='bankFormGroup'>
            <label className='bankLabel'>Recipient Email</label>
            <input
              className='bankInput'
              type='email'
              placeholder='E.g., jane@gmail.com'
              value={recipientEmail}
              onChange={e => setRecipientEmail(e.target.value)}
            />
          </div>

         
          <div className='bankFormGroup'>
            <label className='bankLabel'>Recipient Account Number</label>
            <input
              className='bankInput'
              type='text'
              placeholder='E.g., 987654321'
              value={recipientAccountNumber}
              onChange={e => setRecipientAccountNumber(e.target.value)}
            />
          </div>

          
          <div className='bankFormGroup'>
            <label className='bankLabel'>Amount (₦)</label>
            <input
              className='bankInput'
              type='number'
              placeholder='₦ 0.00'
              value={amount}
              onChange={e => setAmount(e.target.value)}
            />
          </div>

         
          <div className='bankFormGroup'>
            <label className='bankLabel'>Memo (Optional)</label>
            <textarea
              className='bankTextarea'
              placeholder='Rent, dinner, etc.'
              value={memo}
              onChange={e => setMemo(e.target.value)}
            />
          </div>

          <button className='bankSendBtn' onClick={handleTransfer}>
            Send Transfer
          </button>
        </div>
      </div>

      <div className='bankHeroRight'>

        <div className='bankBalanceCard'>
          <p className='bankBalanceLabel'>Available Balance</p>
          <h1 className='bankBalanceAmount'>
            ₦{liveUser?.balance.toLocaleString()}
          </h1>
          <p className='bankBalanceAccounts'>{liveUser?.name}</p>
        </div>

        <div className='bankTransactionCard'>
          <h3 className='bankTransactionTitle'>Transaction History</h3>

          {liveUser?.transactions.length === 0 && (
            <p className='bankNoTx'>No transactions yet.</p>
          )}

          {liveUser?.transactions.map((tx, i) => (
            <div className='bankTransactionItem' key={i}>
              <div>
                <span className='bankTransactionType'>
                  {tx.type === 'debit' ? `To: ${tx.with}` : `From: ${tx.with}`}
                </span>
                <span className='bankTransactionDate'>{tx.timestamp}</span>
              </div>
              <span className={tx.type === 'debit' ? 'bankTransactionDebit' : 'bankTransactionCredit'}>
                {tx.type === 'debit' ? '-' : '+'} ₦{tx.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Hero