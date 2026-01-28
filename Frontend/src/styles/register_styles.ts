export const styles = {
  container: {
    width: "100vw",
    minHeight: "calc(100vh - 60px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    padding: "20px",
    boxSizing: "border-box" as const,
  },
  card: {
    width: "100vh",
    maxWidth: "900px",
    display: "flex",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
  left: {
    flex: 1,
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover" as const,
  },
  right: {
    flex: 1,
    padding: "40px",
  },
  form: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "14px",
  },
  row: {
    display: "flex",
    gap: "12px",
  },
input: {
  flex: 1,
  padding: "10px",
  borderRadius: "6px",
  backgroundColor: "#000000",
  border: "1px solid #d1d5db",
},

inputFull: {
  padding: "10px",
  borderRadius: "6px",
  backgroundColor: "#000000",
  border: "1px solid #d1d5db",
},


  rules: {
    fontSize: "13px",
    color: "#374151",
  },
  button: {
    marginTop: "10px",
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  loginText: {
  textAlign: "center" as const,
  fontSize: "14px",
  color: "black",
},

  loginLink: {
    color: "#2563eb",
    cursor: "pointer",
    fontWeight: "bold",


}};