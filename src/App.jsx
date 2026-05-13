import { useState } from 'react';
import './App.css'

function App() { 

  const [balance, setBalance] = useState('');
  const [rate, setRate] = useState('');
  const [term, setTerm] = useState('30');
  const [output, setOutput] = useState('');
  const [estimates, setEstimates] = useState([]);

  function calculate(balance, rate, term) {   // M = P * (r(1 + r)^n) / ((1 + r)^n - 1)
    let monthlyRate = rate / 100 / 12;
    let numOfPayments = term * 12;
    let numerator = monthlyRate * Math.pow(1 + monthlyRate, numOfPayments);
    let denominator = Math.pow(1 + monthlyRate, numOfPayments) -1;
    return balance * (numerator / denominator);
  }

  function Button({text, onClick, testid, variant}){
  return (
    <button data-testid={testid} onClick = {onClick} className = {variant}>{text}</button>
  )
}

  return (
      <div className = 'app'>
        <h1>Mortgage Calculator</h1>
        <div className = 'dashboard'>
          <div className = 'calculation-card'>
            <label>
              Balance
              <input data-testid='balance' type='number' value = {balance} onChange = {(e)=> setBalance(e.target.value)}/>
            </label>
            <label>
              Interest Rate
              <input data-testid='rate' type='number' step='0.01' value = {rate} onChange = {(e)=> setRate(e.target.value)}/>
            </label>
            <label>
              Term
              <select data-testid='term' value = {term} onChange = {(e)=> setTerm(e.target.value)}>
                <option value='15'>15</option>
                <option value='30'>30</option>
              </select>
            </label>   
            <Button text = 'Calculate' testid = 'submit' variant = 'primary' onClick = {()=> {
              let payment = calculate(balance, rate, term);
              let newEstimate = {
                balance: balance, 
                rate: rate, 
                term: term, 
                payment: payment.toFixed(2)
              }
              setOutput(`$${payment.toFixed(2)} is your payment`);
              setEstimates([
                newEstimate, ...estimates
              ]);

            }}/>
          </div>
          <div className = 'results-panel'>
            <div id='output' data-testid='output'>
              {output}
            </div>
              {estimates.length === 0 ? (
              <>
                <p> No estimates yet.</p>
                <p>Calculate a mortgage to begin.</p>
                <p>Example: $350,000 • 5.8% • 30yr $2054/mo</p> 
              </>
            ) : (
              
                < table className = 'estimates-table'>
                  <thead>
                    <tr>
                      <th>Balance</th>
                      <th>APR</th>
                      <th>Loan Term</th>
                      <th>Monthly Payment</th>
                      <th></th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {estimates.map((estimate, index)=> (
                      <tr key = {index}>
                        <td>
                          {'$'}
                          {Number(estimate.balance).toLocaleString()}
                        </td>
                        <td>
                          {estimate.rate}%
                        </td>
                        <td>
                          {estimate.term} yr
                        </td>
                        <td>
                          {'$'}
                          {Number(estimate.payment).toLocaleString(undefined,{minimumFractionDigits : 2, maximumFractionDigits : 2})}
                        </td>
                        <td>
                          <Button text = 'View Summary' onClick = {()=>
                          console.log('summary') } />
                        </td>
                        <td>
                          <Button text = 'Remove' variant = 'text' onClick = {()=>{
                          setEstimates(estimates.filter((_,i) => i !== index))}} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            
            )}
            
          </div>  
        </div>
      </div> 
  )
}

export default App;