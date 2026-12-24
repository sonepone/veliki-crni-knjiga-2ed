import { useState } from "react";

function EmailValidator() {
console.log('Okinuo sam.');

    const [emailAddress, setEmailAddress] = useState('');
    const [errorDesc, setErrorDesc] = useState('Neka greska');

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function isValidEmail(email) {
  return emailRegex.test(email.trim());
}


// // Examples
// console.log(isValidEmail("user+tag@example.co.uk")); // true
// console.log(isValidEmail("invalid@domain"));         // false



    function handleSubmit(event) {
        event.preventDefault();
        console.log('Form submitted');
        if (!isValidEmail(emailAddress)) {
            setErrorDesc("Neispravna adresa");
        } else {
            setErrorDesc("");
        }
    }

    let errorElement;
    if(errorDesc)
    {
        console.log("errorDesc >" + errorDesc + "<");
        errorElement = <p class="error">{errorDesc}</p>;
    }

    const jsx_content = <><h1>Ja sam</h1></>;

    const jsx_content2 = <>
    <form onSubmit={handleSubmit}>
        <label htmlFor="email" title="Email adresa">Email adresa
            <input name="email" type="text" value={emailAddress} 
                onChange={(e) => setEmailAddress(e.target.value)}>
             </input>
        </label>
        {errorDesc &&<p class="error">{errorDesc}</p>}
        {/* { (errorDesc)? <p class="error">{errorDesc}</p>: ''  } */}
        {/* { errorElement } */}
        <button>Validiraj</button>
    </form>
  </>;


   return jsx_content2;
}

export default EmailValidator;