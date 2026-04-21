import { useState } from "react";

export default function App() {
  const [logged, setLogged] = useState(false);
  const [pass, setPass] = useState("");

  const [title, setTitle] = useState("FERİT TERCAN");

  const [news, setNews] = useState([
    { id: 1, t: "İlk Haber", c: "Ferit Tercan medya platformu yayında." }
  ]);

  const [form, setForm] = useState({ t: "", c: "" });

  function login() {
    if (pass === "1234") setLogged(true);
  }

  function addNews() {
    if (!form.t || !form.c) return;
    setNews([{ id: Date.now(), ...form }, ...news]);
    setForm({ t: "", c: "" });
  }

  if (!logged) {
    return (
      <div style={{background:"black",color:"white",height:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <div>
          <h2>Admin Login</h2>
          <input value={pass} onChange={e=>setPass(e.target.value)} placeholder="Şifre"/>
          <button onClick={login}>Giriş</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{background:"black",color:"white",minHeight:"100vh",padding:20}}>
      <h1 style={{fontSize:40,fontWeight:"bold"}}>{title}</h1>

      <div style={{marginTop:20}}>
        <input placeholder="Başlık" value={form.t} onChange={e=>setForm({...form,t:e.target.value})}/>
        <input placeholder="İçerik" value={form.c} onChange={e=>setForm({...form,c:e.target.value})}/>
        <button onClick={addNews}>Ekle</button>
      </div>

      <div style={{marginTop:30}}>
        {news.map(n=>(
          <div key={n.id} style={{border:"1px solid gray",padding:10,marginTop:10}}>
            <h3>{n.t}</h3>
            <p>{n.c}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
