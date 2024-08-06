import Obniz from "obniz"
import { cold } from "./signals/cold"
import { warm } from "./signals/warm"
import sheets from "./sheets"

const obniz = new Obniz(process.env.OBNIZ_ID as string)

const config = {
  state: "STAY",
  high: 24.5,
  low: 22.5,
}

obniz.onconnect = async () => {
  // 温度センサー
  const bme280 = obniz.wired("BME280", {
    vio: 5,
    vcore: 6,
    gnd: 7,
    csb: 8,
    sdi: 9,
    sck: 10,
    sdo: 11,
  })
  await bme280.applyCalibrationWait()
  await bme280.setIIRStrengthWait(4)

  // IR送信
  const irModule = obniz.wired("IRModule", { vcc: 0, send: 1, recv: 2, gnd: 3 })

  // ディスプレイ初期化
  obniz.display?.clear()

  config.state = "STAY"

  const { temperature, humidity } = await bme280.getAllWait()

  if (temperature >= config.high) {
    irModule.send(cold)
    config.state = "ON"
  } else if (temperature <= config.low) {
    irModule.send(warm)
    config.state = "OFF"
  }

  obniz.display?.print(
    `${temperature}C\n${Math.ceil(humidity)}%\n${config.state}`
  )

  sheets({
    dateTime: new Date().toISOString(),
    temperature,
    humidity,
    state: config.state,
  })
}
