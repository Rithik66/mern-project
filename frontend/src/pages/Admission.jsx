import React, { useState } from 'react'
import MyNavbar from '../Component/Navbar'
import Button from 'react-bootstrap/Button';
import { addmissionUser } from '../api/Api';

export default function Admission() {
    const [admission, setAdmission] = useState({
        name: "",
        gender: "",
        phoneNo: "",
        city: "",
        schoolName: "",
        email: "",
        tenthPercent: "",
        twelfthMark: "",
        twelfthPercent: "",

    })

    const handlechange = (e) => {
        console.log(e.target.value)
        setAdmission({ ...admission, [e.target.name]: e.target.value })
        console.log(admission)
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('submit data', admission)
        const result = await addmissionUser(admission)
        console.log("0000", result)
    }

    return (
        <div>
            <MyNavbar />
            <div className="Admission_form">
                <h1 className='textadmission'>Admission Form</h1>
                <h4 className='textadmission'>Please fill this form</h4>
                <div className="admission">
                    <form onClick={handleSubmit}>
                        <label htmlFor="name">Name</label><br />
                        <input type="text" id="name" name="name" required onChange={handlechange}  /><br />

                        <label className="gender-label" >Gender *</label> <br />
                        <input type="text" onChange={handlechange} name="gender" />
                        <br />

                        <label htmlFor="phone">Phone No</label><br />
                        <input type="number" id="phone" name="phoneNo" required onChange={handlechange} /><br />

                        <label htmlFor="city">City</label><br />
                        <input type="text" id="city" name="city" onChange={handlechange} /> <br />

                        <label htmlFor="email">Email</label> <br />
                        <input type="email" id="email" name="email" required onChange={handlechange} /><br />

                        <label htmlFor="school">School Name</label><br />
                        <input type="text" id="school" name="schoolName" onChange={handlechange} /><br />

                        <label htmlFor="tenthPercent">10<sup>th</sup>%</label><br />
                        <input type="number" id="tenthPercent" name="tenthPercent" onChange={handlechange} /><br />

                        <label htmlFor="twelfthMark">12<sup>th</sup> Mark</label><br />
                        <input type="number" id="twelfthMark" name="twelfthMark" onChange={handlechange} /><br />

                        <label htmlFor="twelfthPercent">12<sup>th</sup>%</label><br />
                        <input type="number" id="twelfthPercent" name="twelfthPercent" onChange={handlechange} /><br />

                        <div>
                            {/* Button trigger modal */}
                            <button
                                type="button"
                                className="btn btn-primary"
                                data-bs-toggle="modal"
                                data-bs-target="#exampleModal"
                            >
                                Submit
                            </button>

                            {/* Modal */}
                            <div
                                className="modal fade"
                                id="exampleModal"
                                tabIndex="-1"
                                aria-labelledby="exampleModalLabel"
                                aria-hidden="true"
                            >
                                <div className="modal-dialog">
                                    <div className="modal-content">
                                        <div className="modal-header">
                                            <h5 className="modal-title" id="exampleModalLabel">
                                                Thank You!
                                            </h5>
                                            <button
                                                type="button"
                                                className="btn-close"
                                                data-bs-dismiss="modal"
                                                aria-label="Close"
                                            />
                                        </div>
                                        <div className="modal-body">
                                         Your admission form was submitted successfully!
                                        </div>
                                        <div className="modal-footer">
                                            <button
                                                type="button"
                                                className="btn btn-secondary"
                                                data-bs-dismiss="modal"
                                            >
                                                Close
                                            </button>
                                            
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
