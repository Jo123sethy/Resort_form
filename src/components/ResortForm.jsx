import React, { useRef } from 'react';


const ResortForm = () => {
    // useRef for every input field
    const firstNameRef = useRef();
    const lastNameRef = useRef();
    const pickupLocationRef = useRef();
    const shuttleYesRef = useRef(); 
    const shuttleNoRef = useRef();
    const numAdultsRef = useRef();
    const totalAmountRef = useRef();
    const checkInDateRef = useRef();
    const checkOutDateRef = useRef();
    const pickUpDateRef = useRef();
    const pickupTimeRef = useRef();
    const wifiYesRef = useRef();
    const wifiNoRef = useRef();
    const streetAddress1Ref = useRef();
    const streetAddress2Ref = useRef();
    const cityRef = useRef();
    const stateRef = useRef();
    const postalCodeRef = useRef();
    const emailRef = useRef();
    const mobileRef = useRef();
    const roomTypeRef = useRef();
    const smokingSelectRef = useRef();
    const guestsRef = useRef();
    const notesRef = useRef();

    const handleResort = (e) => {
        e.preventDefault(); 
        
        // Determine values for Radio/Select fields
        const shuttleService = shuttleYesRef.current.checked ? 'Yes' : 
                               (shuttleNoRef.current.checked ? 'No' : 'N/A');
        
        const wifiLease = wifiYesRef.current.checked ? 'Yes' : 
                          (wifiNoRef.current.checked ? 'No' : 'N/A');

        // Create the formData object
        const formData = {
            // C-BODY
            firstName: firstNameRef.current.value,
            lastName: lastNameRef.current.value,

            // PICK-UP
            pickupLocation: pickupLocationRef.current.value,
            shuttleService: shuttleService,
            numAdults: numAdultsRef.current.value,

            // BOOKING INFORMATION
            totalAmount: totalAmountRef.current.value,
            checkInDate: checkInDateRef.current.value,
            checkOutDate: checkOutDateRef.current.value,
            pickUpDate: pickUpDateRef.current.value,
            pickupTime: pickupTimeRef.current.value,
            wifiLease: wifiLease,

            // ADDRESS
            address: {
                streetAddress1: streetAddress1Ref.current.value,
                streetAddress2: streetAddress2Ref.current.value,
                city: cityRef.current.value,
                state: stateRef.current.value,
                postalCode: postalCodeRef.current.value,
            },

            // CONTACT & DETAILS
            email: emailRef.current.value,
            mobile: mobileRef.current.value,
            roomType: roomTypeRef.current.value,
            smokingPreference: smokingSelectRef.current.value,
            numberOfGuests: guestsRef.current.value,
            notes: notesRef.current.value,
        };
        
        // Print the final object to the console
        console.log(formData);
    }

    return (
        <div className="resort-form-container">
            <div className="image-container">
                <img 
                    src="./assets/resort-img.jpg" 
                    alt="Resort Placeholder"
                />
                <div className="image-overlay">
                    <h1 className="vacation-text">IT'S VACATION TIME</h1>
                </div>
            </div>
            
            <form onSubmit={handleResort}>
                <div className="c-body">
                    <h1>Hotel Guest Registration Form</h1>
                    
                    <div className="form-section">
                        <div className="form-row">
                            <div className="form-group">
                                <p>First Name</p>
                                <input 
                                    type="text" 
                                    id="firstName" 
                                    ref={firstNameRef} 
                                    placeholder="Enter First Name"
                                />
                                <label htmlFor="firstName">First Name</label>
                            </div>
                            
                            <div className="form-group">
                                <p>Last Name</p>
                                <input 
                                    type="text" 
                                    id="lastName" 
                                    ref={lastNameRef} 
                                    placeholder="Enter Last Name"
                                />
                                <label htmlFor="lastName">Last Name</label>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="form-section">
                    <h3>Pick-up Information</h3>
                    
                    <div className="form-group">
                        <p>Pick-up Location</p>
                        <textarea 
                            name="pickupLocation" 
                            id="pickupLocation" 
                            ref={pickupLocationRef}
                            placeholder="Enter pick-up location details"
                        ></textarea>
                    </div>
                    
                    <div className="form-group">
                        <p>Shuttle Service</p>
                        <div className="radio-group">
                            <div className="radio-option">
                                <input 
                                    type="radio" 
                                    name="shuttleService" 
                                    id="shuttleYes" 
                                    value="Yes" 
                                    ref={shuttleYesRef}
                                />
                                <label htmlFor="shuttleYes">Yes</label>
                            </div>
                            <div className="radio-option">
                                <input 
                                    type="radio" 
                                    name="shuttleService" 
                                    id="shuttleNo" 
                                    value="No" 
                                    ref={shuttleNoRef}
                                />
                                <label htmlFor="shuttleNo">No</label>
                            </div>
                        </div>
                    </div>
                    
                    <div className="form-group">
                        <p>Number of Adults</p>
                        <input 
                            type="number" 
                            name="numAdults" 
                            id="numAdults" 
                            ref={numAdultsRef} 
                            placeholder="e.g. 2"
                            min="1"
                        />
                    </div>
                </div>

                <div className="form-section">
                    <h3>Booking Information</h3>
                    
                    <div className="form-group">
                        <p>Total Amount ($)</p>
                        <input 
                            type="number" 
                            name="totalAmount" 
                            id="totalAmount" 
                            ref={totalAmountRef} 
                            placeholder="0"
                            min="0"
                            step="0.01"
                        />
                    </div>
                    
                    <div className="date-inputs">
                        <div className="form-group">
                            <p>Check-in Date</p>
                            <input 
                                type="date" 
                                name="checkInDate" 
                                id="checkInDate" 
                                ref={checkInDateRef} 
                            />
                            <label htmlFor="checkInDate">Check-in Date</label>
                        </div>
                        
                        <div className="form-group">
                            <p>Check-out Date</p>
                            <input 
                                type="date" 
                                name="checkOutDate" 
                                id="checkOutDate" 
                                ref={checkOutDateRef} 
                            />
                            <label htmlFor="checkOutDate">Check-out Date</label>
                        </div>
                        
                        <div className="form-group">
                            <p>Pick-up Date</p>
                            <input 
                                type="date" 
                                name="pickUpDate" 
                                id="pickUpDate" 
                                ref={pickUpDateRef} 
                            />
                            <label htmlFor="pickUpDate">Pick-up Date</label>
                        </div>
                    </div>
                    
                    <div className="form-row">
                        <div className="form-group">
                            <p>Pick-up Time</p>
                            <input 
                                type="time" 
                                name="pickupTime" 
                                id="pickupTime" 
                                ref={pickupTimeRef} 
                            />
                            <label htmlFor="pickupTime">Hour Minutes</label>
                        </div>
                        
                        <div className="form-group">
                            <p>Lease Pocket Wifi ($5)</p>
                            <div className="radio-group">
                                <div className="radio-option">
                                    <input 
                                        type="radio" 
                                        name="wifiLease" 
                                        id="wifiYes" 
                                        value="Yes" 
                                        ref={wifiYesRef}
                                    />
                                    <label htmlFor="wifiYes">Yes</label>
                                </div>
                                <div className="radio-option">
                                    <input 
                                        type="radio" 
                                        name="wifiLease" 
                                        id="wifiNo" 
                                        value="No" 
                                        ref={wifiNoRef}
                                    />
                                    <label htmlFor="wifiNo">No</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="form-section">
                    <h3>Address Information</h3>
                    
                    <div className="form-group">
                        <p>Street Address</p>
                        <input 
                            type="text" 
                            name="address1" 
                            id="streetAddress1" 
                            ref={streetAddress1Ref}
                            placeholder="Enter street address"
                        />
                        <label htmlFor="streetAddress1">Street Address</label>
                    </div>
                    
                    <div className="form-group">
                        <p>Street Address Line 2</p>
                        <input 
                            type="text" 
                            name="address2" 
                            id="streetAddress2" 
                            ref={streetAddress2Ref}
                            placeholder="Apartment, suite, etc. (optional)"
                        />
                        <label htmlFor="streetAddress2">Street Address Line 2</label>
                    </div>
                    
                    <div className="form-row">
                        <div className="form-group">
                            <p>City</p>
                            <input 
                                type="text" 
                                name="city" 
                                id="city" 
                                ref={cityRef}
                                placeholder="Enter city"
                            />
                            <label htmlFor="city">City</label>
                        </div>
                        
                        <div className="form-group">
                            <p>State</p>
                            <input 
                                type="text" 
                                name="state" 
                                id="state" 
                                ref={stateRef}
                                placeholder="Enter state"
                            />
                            <label htmlFor="state">State</label>
                        </div>
                    </div>
                    
                    <div className="form-group">
                        <p>Postal / Zip Code</p>
                        <input 
                            type="text" 
                            name="postalCode" 
                            id="postalCode" 
                            ref={postalCodeRef}
                            placeholder="Enter postal code"
                        />
                        <label htmlFor="postalCode">Postal / Zip Code</label>
                    </div>
                </div>
                
                <div className="form-section">
                    <h3>Contact & Room Details</h3>
                    
                    <div className="form-row">
                        <div className="form-group">
                            <p>Email</p>
                            <input 
                                type="email" 
                                name="email" 
                                id="email" 
                                ref={emailRef} 
                                placeholder="example123@gmail.com" 
                            />
                            <label htmlFor="email">Email Address</label>
                        </div>
                        
                        <div className="form-group">
                            <p>Mobile</p>
                            <input 
                                type="tel" 
                                name="mobile" 
                                id="mobile" 
                                ref={mobileRef} 
                                placeholder="(000) 000-0000" 
                            />
                            <label htmlFor="mobile">Mobile Number</label>
                        </div>
                    </div>
                    
                    <div className="form-row">
                        <div className="form-group">
                            <p>Room Type</p>
                            <select name="roomtype" id="roomTypeSelect" ref={roomTypeRef}>
                                <option value="">Select a room type</option>
                                <option value="Single">Single ($100)</option>
                                <option value="Double">Double ($100)</option>
                                <option value="Queen">Queen ($100)</option>
                                <option value="King">King ($100)</option>
                                <option value="2-Bedroom">2-Bedroom ($100)</option>
                                <option value="Suite">Suite ($100)</option>
                            </select>
                            <label htmlFor="roomTypeSelect">Select Room Type</label>
                        </div>
                        
                        <div className="form-group">
                            <p>Smoking Preference</p>
                            <select name="smoking" id="smokingSelect" ref={smokingSelectRef}>
                                <option value="">Please select</option>
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </select>
                            <label htmlFor="smokingSelect">Smoking Preference</label>
                        </div>
                    </div>
                    
                    <div className="form-group">
                        <p>Number of Guests</p>
                        <input 
                            type="number" 
                            name="guests" 
                            id="guests" 
                            ref={guestsRef} 
                            placeholder="e.g. 2"
                            min="1"
                        />
                    </div>
                    
                    <div className="form-group">
                        <p>Special Notes</p>
                        <textarea 
                            name="notes" 
                            id="notes" 
                            ref={notesRef}
                            placeholder="Any special requests or notes..."
                        ></textarea>
                    </div>
                </div>
                
                <p className="declaration">
                    The submission of this form makes a reservation for the type of room selected in the form. Any changes prior to the scheduled occupancy should be communicated to us at least 24 hours prior, which may be subject to availability of request.
                    <span className="sub">
                        Check-in time shall be at 2:00 PM and checkout time shall be at 12:00 PM.
                    </span>
                </p>

                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default ResortForm;