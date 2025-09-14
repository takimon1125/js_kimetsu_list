'use strict'
// 初期表示
getKimetu('all');

// 鬼滅ラジオボタンを変更した時のイベント
const kimetuRadio = document.getElementById('js-radio');
kimetuRadio.addEventListener('change', (event) => {
    showLoading();
    const kimetuRow = document.getElementById('js-kimetu-list');
    // 鬼滅のデータ表示をリセット
    kimetuRow.innerHTML = '';
    getKimetu(event.target.value);
});

async function getKimetu(category){
    try{
        const response = await fetch(`https://ihatov08.github.io/kimetsu_api/api/${category}.json`)
        if (!response.ok){
            consle.log('ネットワークエラーが発生しました');
        }
        const kimetus = await response.json()
        kimetus.forEach(kimetu => {
            const colKimetu = `<div class="col mb-5">
                    <div class="col card">
                        <img src="https://ihatov08.github.io/${kimetu.image}"
                            class="card-img-top" alt="">
                        <div class="card-body">
                            <h5 class="card-title">${kimetu.name}</h5>
                            <h6 class="card-subtitle mb-2 text-body-secondary">${kimetu.category}</h6>
                        </div>
                    </div>
                </div>`
            
            const kimetuRow = document.getElementById('js-kimetu-list') 
            kimetuRow.innerHTML = kimetuRow.innerHTML + colKimetu;
        });
    }catch(error){
        console.error('エラーが発生しました:', error)
    }finally{
        hideLoading();
    }
}

//ローディング表示
function showLoading() {
    document.getElementById('loading').classList.remove('d-none');
    document.documentElement.style.overflow = 'hidden';
}

//ローディング非表示
function hideLoading() {
    document.getElementById('loading').classList.add('d-none');
    document.documentElement.style.overflow = '';
}