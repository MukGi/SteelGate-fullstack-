import React, {useState} from 'react'



function Steelgate() {

  const passwordLength=10;
  const includeUppercase  = false;
  const includeNumerics = true;
  const includeSymbols = true;
  const includeLowerCase = true;

  const upperCase = includeUppercase ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ":"";
  const lowerCase = includeLowerCase ? "abcdefghijklmnopqrstuvwxyz":"";
  const numerics = includeNumerics ? "0123456789": "";
  const symbols = includeSymbols ? "!@#$%^&*()_+}":"";

  let possibleCharacters = ""
   possibleCharacters += includeUppercase ? upperCase:"";
   possibleCharacters += includeNumerics ? numerics:"";
   possibleCharacters += includeLowerCase ? lowerCase:"";
   possibleCharacters += includeSymbols ? symbols:"";
  
  const [password, setPassword] = useState("")

  function generatePassword() {
    let userPassword = "";

    for (let i = 0; i < passwordLength; i++) {
    let randomIndex = Math.floor(Math.random()*possibleCharacters.length)
    userPassword += possibleCharacters[randomIndex]
    }
    setPassword(userPassword)
  }
    
  return (
    <>
   <div className=' text-[#FFFF] border border-amber-600 w-200 h-150'>
    <div className='text-[#00FF41] border border-[#00FF41] w-full h-50'> {password}</div>
    <div className='flex flex-row gap-1'>
      <div className='border bg-white w-8 h-2 '/>
      <div className='border bg-white w-8 h-2 '/>
      <div className='border bg-white w-8 h-2 '/>
      <div className='border bg-white w-8 h-2 '/>
      password-strength
    </div>
    <div className='w-full flex justify-center'>
        <input type="range" 
        min={8}
        max={32}
        className='w-80 accent-amber-300 cursor-pointer'
        />
      </div>

      {/**Password Customization Options*/}
    <div className='grid grid-cols-2 justify-items-center'>
      <div>
        <input 
        type="checkbox"
        id="uppercase"
        name= "Uppercase"/>
        <label htmlFor='uppercase'>Uppercase</label>
      </div>

      
      <div> 
        <input type="checkbox"
        id='lowercase'
        name='Lowercase'
        />
        <label htmlFor="lowercase">Lowercase</label>
      </div>

      <div>
        <input type="checkbox" id='numerics' />
        <label htmlFor="numerics">Numberics</label>
      </div>

      <div>
        <input type="checkbox" id='symbols' />
        <label htmlFor="symbols">Symbols</label>
      </div>

      <div className='flex flex-row gap-1'>
        <button type="button" onClick={generatePassword}>Generate</button>
      <button type="button">Save</button>
      </div>
      
      
    </div>
   </div>
    
    </>
  )
}

export default Steelgate
