import { Form } from "react-router-dom";
import "./contact.css";
import { useState } from "react";
import axios from "axios";

const Contact = () => {
    const [fname, setFname] = useState("");
    const [lname, setLname] = useState("");
    const [phone, setPhone] = useState("");
    const [pass, setPass] = useState("");


    async function handleSubmit(e) {
        e.preventDefault();

        try {

            const res = await axios.post("http://localhost:5000/postdata", {
                fname,
                lname,
                phone,
                pass

            });
            console.log("run");
            console.log(res.data.msg);
            if (res.data.msg) {
                setFname("");
                setLname("");
                setPass("");
                setPhone("");
            }
        }
        catch (err) {
            console.log("error occured", err);
        }


    }

    return (<>
        <div className="form_container">
            <form onSubmit={handleSubmit}>
                <label>first name</label>
                <input type="text" required id="fn" value={fname} onChange={(e) => { setFname(e.target.value) }} />
                <label>last name</label>
                <input type="text" required id="ln" value={lname} onChange={(e) => { setLname(e.target.value) }} />
                <label>phone no</label>
                <input type="text" id="pn" value={phone} onChange={(e) => { setPhone(e.target.value) }} />
                <label>password</label>
                <input type="password" id="ps" value={pass} onChange={(e) => { setPass(e.target.value) }} />
                <button type="submit" id="submit">submit</button>
            </form>
        </div>
    </>)
}

export default Contact;