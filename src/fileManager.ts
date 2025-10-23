export interface LogData {
  code: number;
  message?: string;
  result: {
    download: number;
    upload: number;
  };
}

export const writeLog = (logData: LogData) => {
  if (logData.code === 0) {
    writeSuccessfulLog(logData);
  } else {
    writeErrorLog(logData);
  }
};

const writeSuccessfulLog = async (logData: LogData) => {
  const date = getCurrentDateTime();
  const fileName = `log_${date}.json`;
  console.log("Writing to disk...");
  await Bun.write(`./logs/${fileName}`, JSON.stringify({ logData }));
  console.log(`Log successfully written to ${fileName}`);
  process.exit(0);
};

const writeErrorLog = async (logData: LogData) => {
  const date = getCurrentDateTime();
  const fileName = `error_log_${date}.json`;
  console.log("Writing to disk...");
  await Bun.write(`./logs/${fileName}`, JSON.stringify({ logData }));
  console.log(`Log successfully written to ${fileName}`);
  process.exit(0);
};

const getCurrentDateTime = () => {
  const date = new Date()
    .toLocaleString("sv")
    .replace(/ (\d+):(\d+):\d+/, "-$1$2");
  return date;
};
