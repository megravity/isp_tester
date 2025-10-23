import { writeLog, type LogData } from "./fileManager";
import { generateSpeedTest } from "./speedTester";
import { parseBuffer } from "./buffer";

const main = async () => {
  console.log("Starting speedtest...");
  const { buffer, code } = await generateSpeedTest();

  console.log("speedtest-cli has finished with code:", code);

  let logData: LogData = { code: code, result: { download: 0, upload: 0 } };

  if (code !== 0) {
    logData.message = buffer.toString();
    writeLog(logData);
  }

  console.log("Speed test successful, parsing buffer...");
  const result = parseBuffer(buffer);

  console.log("Buffer parsing successful, writing log...");
  logData.result = result;
  writeLog(logData);
};

main();
