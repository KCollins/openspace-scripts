async function connectAndRedirect(addr) {
  //setup the api params
  var host = addr;
  var api = await window.openspaceApi(host, 4682);
  //notify users on disconnect
  api.onDisconnect(() => {
    console.log("disconnected");
    openspace = null;
  });
  //notify users and map buttons when connected
  api.onConnect(async () => {
    try {
      openspace = await api.library();
      console.log('connected');
      await openSpaceWeather();
    } catch (e) {
      console.log('OpenSpace library could not be loaded: Error: \n', e);
      return;
    }
  })
  //connect
  await api.connect();
};

async function getWallTime() {
  let date = (await openspace.time.currentWallTime())[1];
  return {
    yyyy: date.substring(0, 4),
    mm: date.substring(5, 7),
    dd: date.substring(8, 10)
  }
}

async function getGameTime() {
  let j2000 = (await openspace.time.currentTime())[1];
  let date = (await openspace.time.convertTime(j2000))[1];
  return {
    yyyy: date.substring(0, 4),
    mm: date.substring(5, 7),
    dd: date.substring(8, 10)
  }
}

async function openSpaceWeather() {
  //let date = await getWallTime();
  let date = await getGameTime();
  let address = `https://spaceweather.com/archive.php?view=1&day=${date.dd}&month=${date.mm}&year=${date.yyyy}`;
  window.location.replace(address);
}