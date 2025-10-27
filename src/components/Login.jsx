import React, {useState} from 'react';
export default function Login({onLogin}) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const tryLogin = ()=>{

    if(user === 'admin' && pass === '1234') {
      onLogin({name:'Admin'});
    } else {
      alert('Invalid credentials. Use admin / 1234');
    }
  }
  return (
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',height:'100vh'}}>
      <div className="login-container">
        <h2>WeAnalyz Helpdesk — Login</h2>
        <input style={{width:"300px",height:"38px",borderRadius:"10px"}} placeholder="Username" value={user} onChange={(e)=>setUser(e.target.value)} />
        <input type="password" placeholder="Password" value={pass} onChange={(e)=>setPass(e.target.value)} />
        <button className="primary" onClick={tryLogin}>Sign in</button>
        <div className="footer">Use <b>admin</b> / <b>1234</b></div>
      </div>
    </div>
  )
}