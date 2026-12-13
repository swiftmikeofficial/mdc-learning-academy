export default function PaymentVerifyPage() {
  return (
    <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"#f6f8f5",fontFamily:"Arial,sans-serif",color:"#102f34"}}>
      <section style={{maxWidth:520,background:"white",padding:36,border:"1px solid #dce6e3",borderRadius:8,textAlign:"center"}}>
        <img src="/mdc-logo.jpg" alt="MDC Learning Academy" style={{width:72,height:72,objectFit:"contain"}} />
        <h1 style={{fontSize:26}}>Thank you for applying</h1>
        <p style={{lineHeight:1.7,color:"#667a7d"}}>Your payment is being confirmed. Once Paystack confirms the transaction, your application form will be sent to the email address you provided. Please check your inbox and spam folder.</p>
        <a href="/" style={{display:"inline-block",marginTop:12,background:"#14535c",color:"white",padding:"13px 20px",borderRadius:4,textDecoration:"none",fontWeight:700}}>Return to homepage</a>
      </section>
    </main>
  );
}
