import { useState } from "react";

function EmailValidator() {
console.log('Okinuo sam.');

    const [emailAddress, setEmailAddress] = useState('');


    function handleSubmit(event) {
        event.preventDefault();
        console.log('Form submitted');
    }

    const jsx_content = <><h1>Ja sam</h1></>;

    const jsx_content2 = <>
    <form>
        <label htmlFor="">
            <input name="eemail" type="text"></input>
        </label>
    </form>
  </>;


   return jsx_content2;
}

export default EmailValidator;