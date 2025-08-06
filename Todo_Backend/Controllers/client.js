socket.addEventListener("message", (event) => {
  if (event.data instanceof ArrayBuffer) {
    const view = new DataView(event.data);
    console.log("Binary message:", view.getInt32(0));
  } else {
    console.log("Text message:", event.data);
  }
});

