import { fetchPrice } from '../api.ts';
import { useState } from 'react';

function BeforeIsLoading() {

  const [guests, setGuests] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [pricedGuests, setPricedGuests] = useState<number>(0);

  const handleClick = () => {

    const newGuests = guests + 1;
    
    setGuests(newGuests); 

    /**
     * isLoading 제어 방식의 문제점
     * 
     * 중복 요청 방지만 되고 "최신" 조건 반영이 안 됨 
     * 1번 클릭 이후 클릭은 isLoading에 의해 무시 됨
     * 
     */

    if (!isLoading) {
      setIsLoading(true);
      fetchPrice(newGuests).then((p) => { 
        setPrice(p);
        setPricedGuests(newGuests);
      })
      .finally(() => {
        setIsLoading(false);
      })
    }
  }

  return (
    <div>
      <button onClick={handleClick}>
        인원 추가
      </button>

      <p>가격: {price}원 ({pricedGuests}명 기준)</p>
      <p>선택한 인원: {guests} 명 {isLoading ? '<로딩중>' : ''}</p>
    </div>
  )
    
}

export default BeforeIsLoading
