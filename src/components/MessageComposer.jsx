import React, {useState} from 'react';

export default function MessageComposer({onSend}) {
  const [text, setText] = useState('');
  return (
    <div>
      <textarea rows={3} value={text} onChange={(e)=>setText(e.target.value)} placeholder="Write a message..." />
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:8}}>
        <div className="small">Press Enter or click Send</div>
        <div style={{display:'flex',gap:8}}>
          <button className="primary" onClick={()=>{
            if(!text.trim()) return;
            onSend(text.trim());
            setText('');
          }}>Send</button>
        </div>
      </div>
    </div>
  )
}
