console.log("hello")
axios.get("http://127.0.0.1:8000/url/api/get-all").then(res => console.log(res.data))