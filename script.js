const name = "Moni";
let xp = 8600;

function nivelDoHeroi(xp) {
  if (xp < 1000) {
    return "Ferro";
  } else if (xp <= 2000) {
    return "Bronze";
  } else if (xp <= 5000) {
    return "Prata";
  } else if (xp <= 7000) {
    return "Ouro"
  } else if (xp <= 8000) {
    return "Platina";
  } else if (xp <= 9000) {
    return "Ascendente";
  } else if (xp <= 10000) {
    return "Imortal";
  } else {
    return "Radiante";
  }
}

function mensagem(name, xp) {
  const nivel = nivelDoHeroi(xp);

  console.log(`O herói de nome ${name} está no nivel ${nivel}`)
}

mensagem(name, xp);
