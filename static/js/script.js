


  //VALIDER CHAMPS VIDE
  function champVide(id) {
    let champ = document.getElementById(id)
    console.log(id)
    return champ.value == null || champ.value.length < 1
}

  //VALIDER AGE
function validerAge(){
    var no;
    no = Number(document.getElementById("age").value);
    if(no<0 || no>30){
        return false;
    }
    else{
        return true;
    }
}

  // VALIDER LA TAILLE DU NOM
  function validerNomTaille(){
    var nomT = document.getElementById("nom").value;
    if(nomT.length< 3 || nomT.length > 20){
        return false
    }else{
        return true
    }
  }

  // VALIDE L'ABSENCE DE VIGULE
  function validerNom(){
    var nom = document.getElementById("nom").value;
    for(var i=0; i < nom.length; i++){
        if(nom.charAt(i) == ','){
            return false
        }    
    }
    return true;
  }

  function validerEspece(){
    var esp = document.getElementById("espece").value;
    for(var i=0; i < esp.length; i++){
        if(esp.charAt(i) == ','){
            return false
        }    
    }
    return true;
  }

  function validerRace(){
    var race = document.getElementById("race").value;
    for(var i=0; i < race.length; i++){
        if(race.charAt(i) == ','){
            return false
        }    
    }
    return true;
  }

  //VALIDER EMAIL
  function validerEmailVirg(){
    var emailV = document.getElementById("email").value;
    for(var i=0; i < emailV.length; i++){
        if(emailV.charAt(i) == ','){
            return false
        }    
    }
   
    return true;
  }

  function validerEmail(){
    var email = document.getElementById("email").value;
    var pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    
    if (email.match(pattern)){
       return true
    }
    else{
       return false
    }
  }

  // VALIDER ADRESSE
  function validerAdresseVirg(){
    var adrsV = document.getElementById("adresse").value;
    for(var i=0; i < adrsV.length; i++){
        if(adrsV.charAt(i) == ','){
            return false
        }    
    }
    return true;
  }

  function validerCp(){
    var cp = document.getElementById("cp").value;
    var pattern = /^[A-Z]+[0-9]+[A-Z]+[ ]+[0-9]+[A-Z]+[0-9]$/;
    if (cp.match(pattern)){
        return true
     }
     else{
        return false
     }
   
  }



// VÉRIFIE LA VALIDITÉ DU FORMULAIRE
function formulaireEstValide() {
    
    ids = ["nom", "espece", "race", "age", "description", "email", "adresse", "ville", "cp"]
    for (let i in ids) {
        if (champVide(ids[i])){
            erreurVide = document.getElementById("erreurVide")
            erreurVide.innerHTML = "Au moins un champ est vide"
            return false;
        }else{
            erreurVide.innerHTML = ""
        }
    }

    if(!validerNom()){
        erreurNom = document.getElementById("erreurNom")
        erreurNom.innerHTML = "Le nom de l'animal ne peuvent pas contenir de ',', veuillez corriger svp." 
        //return false;
    }else{
        erreurNom.innerHTML = ""
     }
        
     if(!validerRace()) {
        erreurRace = document.getElementById("erreurRace")
        erreurRace.innerHTML = "Le champ *Race de l'animal* ne peut pas contenir de ',', veuillez corriger svp."
        //return false;
     }else{
        erreurRace.innerHTML = ""
     }
        
    if (!validerAge()){
        erreurAge = document.getElementById("erreurAge")
        erreurAge.innerHTML = "L'âge est invalide ! L'âge de l'animal doit être une valeur numérique entre 0 et 30."
        //return false;
    }else{
        erreurAge.innerHTML = ""
     }

     if(!validerNomTaille()){
        erreurNomTaille = document.getElementById("erreurNomTaille")
        erreurNomTaille.innerHTML = "Le nom est invalide ! Il doit se trouver entre 3 et 20 caractères."
        //return false; 
     }else{
        erreurNomTaille.innerHTML = ""
     }
       
     if(!validerEspece()) {
        erreurEsp = document.getElementById("erreurEsp")
        erreurEsp.innerHTML = "Le champ *Espèce* ne peut pas contenir de ',', veuillez corriger svp."
     }else{
        erreurEsp.innerHTML = ""
     }
    
    if(!validerEmailVirg()){
        erreurEmailVirg = document.getElementById("erreurEmailVirg")
        erreurEmailVirg.innerHTML = "L'adresse courriel ne doit pas contenir de ',', veuillez corriger svp ."
    }else{
        erreurEmailVirg.innerHTML = ""
     }

    if(!validerEmail()){
        erreurEmail = document.getElementById("erreurEmail")
        erreurEmail.innerHTML = "L'adresse courriel n'est pas valide, veuillez corriger svp."
    }else{
        erreurEmail.innerHTML = ""
     }

    if(!validerCp()){
        erreurCp = document.getElementById("erreurCp")
        erreurCp.innerHTML = "Adresse invalide, le code postal ne correspond pas."
    }else{
        erreurCp.innerHTML = ""
     }

     if(!validerNom()){
        return false
     }
     if(!validerRace()){
        return false
     }
     if(!validerAge()){
        return false
     }
     if(!validerNomTaille()){
        return false
     }
     if(!validerEspece()){
        return false
     }
     if(!validerEmail()){
        return false
     }
     if(!validerEmailVirg()){
        return false
     }
     if(!validerCp()){
        return false
     }
     if(!validerAdresseVirg()){
        return false
     }

    return true;
}

// VALIDE LE FORMULAIRE
function validation() {
    
    if (formulaireEstValide()) {
        let form = document.getElementById("monForm")
        form.submit()
    } 
}




