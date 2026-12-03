import { Navigate } from "react-router-dom";

function ForgotPassword({email,onclick,onClick,onChange,notification,newPassword,showInput}){
       let element
    if(notification.errorMsg){
        element=<h4 className="error-msg">{notification.errorMsg}</h4>
    }
    if(notification.succesMsg){
        element=<h4 className="succes-msg">{notification.succesMsg}</h4>
    }
    const divContainer= <div className="confirm-otp-pin-container">
                <label htmlFor="pin">ENTER OTP</label>
                <input type="number" id="pin"  name="pin" onChange={onChange}/>
                <button onClick={onClick}>Confirm OTP</button>
            </div>
    const passWordContainer= <div className="new-password-container">
                <label htmlFor="new-password">Enter new password</label>
                <input type="password" id="new-password" name="newPassword" onChange={onChange} />
                <button onClick={newPassword}>Submit</button>
            </div>

    if(notification.succesMsg ==="Password Changed"){
return (
    <Navigate to="/login" replace />
)
    }
    return(
        <div>

            <h1>Email Recovery</h1>
            {element}
            <div className="send-otp">
                <h2>Sending OTP</h2>
                 <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Email address
                        </label>

                        <input
                            type="email"
                            name="email"
                            id="email"
                            onChange={onChange}
                            required
                            placeholder="you@example.com"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                        />
                    </div>
                <button className="send" onClick={onclick}>Confirm</button>
            </div>



            
            {showInput.otpPin?divContainer:""}
            {showInput.showPassword?passWordContainer:""}
         

           
        </div>
    )
}

export default ForgotPassword
