import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';

import {useState} from 'react';

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}


export default function ConditionalContent_new() {
  const[email,setEmail] = useState(null);
  const[emailValid,setEmailValid] = useState(null);  

console.log(`ConditionalContent_new: email = [${email}]; emailValid = [${emailValid}]`);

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
<Box
  component="section"
  sx={{
    p: 2,
    border: '1px dashed grey',
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
    alignItems: 'flex-start'
  }}
>
  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
    <TextField
      type="email"
      label="Email"
      variant="outlined"
      onChange={handleChange}
      sx={{
        '& .MuiInputBase-root': {
          height: '39px'
        }
      }}
    />

    <Button
      variant="contained"
      onClick={onClick}
      sx={{ height: '39px' }}
    >
      Validate
    </Button>
  </Box>

  {emailValid !== null && (
    <Alert severity={emailValid ? "success" : "error"}>
      {emailValid
        ? "Email je validan."
        : "Email nije ispravnog formata."}
    </Alert>
  )}
</Box>
   </>;

return jsx_code;

    return(<>
      <h2>ConditionalContent_new</h2>
    </>);
}