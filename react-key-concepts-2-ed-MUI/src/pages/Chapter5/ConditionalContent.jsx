import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';

import {useState} from 'react';

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}


export default function ConditionalContent() {
  const[email,setEmail] = useState(null);
  const[emailValid,setEmailValid] = useState(null);  

console.log(`ConditionalContent: email = [${email}]; emailValid = [${emailValid}]`);

  const onClick = (e) => {
    console.log('ovo je onClick - email>' + email + '<');
    setEmailValid(validateEmail(email));
  };
   const handleChange = (event) => {
      console.log('ovo je handleChange');  
      setEmail(event.target.value);
      setEmailValid(null);
   };

  // sx={{p: 2, border: '1px dashed grey', display: 'flex', flexDirection: 'row'}
  // sx={{borderRadius: '10', width: 100, height: 100, backgroundColor: 'grey'}}
   const jsx_code = <>
      <Box component="section" sx={{p: 2, border: '1px dashed grey', display: 'flex' , gap: 2}} >
          <Box component="div"  >
            <TextField  type='email' label='Email' variant='outlined' fullWidth
               onChange={handleChange}></TextField>
            <Button variant='contained' onClick={onClick}>Contained</Button>
          </Box>
          { (emailValid !== null) && <Alert severity={emailValid ? "success" : "error"}>{emailValid ? "Email je validan." : "Email nije ispravnog formata."}</Alert> }
      </Box>
   </>;

return jsx_code;

    return(<>
      <h2>ConditionalContent</h2>
    </>);
}