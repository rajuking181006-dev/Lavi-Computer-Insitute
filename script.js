<script>
  document.getElementById("waJoinForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const mobile = document.getElementById("studentMobile").value.trim();

    if (name === "" || mobile === "") {
      alert("Please fill in all details.");
      return;
    }

    const yourNumber = "919711944143";
    const message = `Hello, I want to join the institute WhatsApp group.%0AName: ${name}%0AMobile: ${mobile}`;
    const whatsappLink = `https://chat.whatsapp.com/CEIibQamaCsEu8F8sjGbFR${yourNumber}?text=${message}`;

    window.open(whatsappLink, "_blank");

    setTimeout(() => {
      window.location.href = "https://chat.whatsapp.com/AbCdEfGhIjKlMnOpQrStUv";
    }, 1500);
  });
</script>