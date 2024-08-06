import { google } from "googleapis"
import { GoogleAuth } from "google-auth-library"

type Props = {
  dateTime: string
  temperature: number
  humidity: number
  state: string
}

export default async function ({
  dateTime,
  temperature,
  humidity,
  state,
}: Props) {
  const auth = new GoogleAuth({
    keyFile: "./keys/obniz-temperature-logger-21519abb57eb.json",
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  })

  const service = google.sheets({ version: "v4", auth })

  service.spreadsheets.values.append({
    spreadsheetId: process.env.SHEET_ID,
    range: "logs!A1",
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [[dateTime, temperature, humidity, state]],
    },
  })
}
