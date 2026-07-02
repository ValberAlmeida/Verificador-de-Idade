function verificar() {

    var data = new Date();
    var ano = data.getFullYear();
    var fano = document.getElementById('txtano');
    var res = document.querySelector('div#res');

    if (fano.value.length == 0 || Number(fano.value) > ano) {

        window.alert('[ERRO] Verifique os dados e tente novamente')




    } else {

        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        res.innerHTML = `Idade Calculada: ${idade}`
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')

        if (fsex[0].checked) {

            genero = 'Homem'


            if (idade >= 0 && idade < 10) {

                //criança
                img.setAttribute('src', 'imagem/bebem.jpeg')


            } else if (idade < 21) {

                //jovem
                img.setAttribute('src', 'imagem/jovemm.png')

            } else if (idade < 50) {

                // adulto
                img.setAttribute('src', 'imagem/adultom.jpg')

            } else {

                //idoso
                img.setAttribute('src', 'imagem/idosom.jpeg')

            }



        } else if (fsex[1].checked) {

            genero = 'Mulher'


            if (idade >= 0 && idade < 10) {

                //criança
                img.setAttribute('src', 'imagem/bebef.jpeg')

            } else if (idade < 21) {

                //jovem
                img.setAttribute('src', 'imagem/jovemf.jpeg')

            } else if (idade < 50) {

                // adulto
                img.setAttribute('src', 'imagem/adultof.jpeg')

            } else {

                //idoso
                img.setAttribute('src', 'imagem/idosof.jpeg')

            }




        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${genero} com ${idade} Anos`
        res.appendChild(img)
    }

}