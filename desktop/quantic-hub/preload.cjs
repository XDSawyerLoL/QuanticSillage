const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("quanticHub", {
  open: (url) => ipcRenderer.invoke("hub:open", url)
});