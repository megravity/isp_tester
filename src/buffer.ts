export const parseBuffer = (buffer: Buffer<ArrayBufferLike>) => {
  let result = { download: 0, upload: 0 };

  const stringBuffer = buffer.toString();
  const lines = stringBuffer.split(/\r?\n|\r|\n/g);

  for (const line of lines) {
    if (line.match(/Download:/)) {
      const dlSpeedString = line.match(/[0-9]*\.[0-9]+/gi);
      if (dlSpeedString) {
        result.download = parseFloat(dlSpeedString[0]);
      }
    }

    if (line.match(/Upload:/)) {
      const ulSpeedString = line.match(/[0-9]*\.[0-9]+/gi);
      if (ulSpeedString) {
        result.upload = parseFloat(ulSpeedString[0]);
      }
    }
  }
  return result;
};
