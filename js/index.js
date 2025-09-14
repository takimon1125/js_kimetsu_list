'use strict'
// 鬼滅ラジオボタンを変更した時のイベント
createKimetuListView('all');
const kimetuRadio = document.getElementById('js-radio');
kimetuRadio.addEventListener('change', (event) => {
    createKimetuListView(event.target.value);
});

function fetchKimetuList(category){
    return fetch(`https://ihatov08.github.io/kimetsu_api/api/${category}.json`)
        .then(response => {
            if (!response.ok) {
                return Promise.reject(new Error(`${response.status}: ${response.statusText}`));
            } else {
                return response.json();
            }
        });
}

async function createKimetuListView(category){
    try{
        showLoading()
        const kimetuList = await fetchKimetuList(category);
        const kimetuView = createKimetuView(kimetuList)
        displayView(kimetuView)
        hideLoading()
    } catch (error) {
        console.error(`エラーが発生しました: ${error}`);
    }
}

function createKimetuView(kimetuList){
    let colKimetuList = '';
    kimetuList.forEach(kimetu => {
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
            colKimetuList += colKimetu;
        });
    return colKimetuList;
}

function displayView(view){
    const kimetuRow = document.getElementById('js-kimetu-list') 
    kimetuRow.innerHTML = view;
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