import Obniz from "obniz"

const obniz = new Obniz(process.env.OBNIZ_ID as string)
obniz.onconnect = async () => {
  const irModule = obniz.wired("IRModule", { vcc: 0, send: 1, recv: 2, gnd: 3 })
  irModule.start((data) => {
    console.log(JSON.stringify(data))
  })
}
