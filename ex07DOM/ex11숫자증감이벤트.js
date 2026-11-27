 // 1. 내가 js에서 활용할것 같은 요소를 가져오기
        let num = document.getElementById('num');
        let like = document.getElementById('like');
        let dislike = document.getElementById('dislike');
        // 2. 좋아요 버튼을 누르면 num이 +1씩 증가
        //num.innerHTML =Number(num.innerHTML) +1
        like.addEventListener('click', ()=> {
            // 데이터의 자료형을 파악하는 방법
            // typeof 데이터
            //console.log(typeof num.innerHTML); //String
            //console.log(typeof Number(num.innerHTML)); //Number

            num.innerHTML=Number(num.innerHTML)+1
       
        })
        // 3. 싫어요 버튼을 누르면 num이 -1씩 감소
        dislike.addEventListener('click',()=> {
            // 3-1. 만약에 0미만이면 '0이하로 내려갈수 없습니다' alert창에 출력
            // num이 0미만으로 내려가지 않도록 만들기
            if(Number(num.innerHTML)>0){
                num.innerHTML = Number(num.innerHTML)-1

            }else{
                alert('0이하로 내려갈수 없습니다');
            }
        })