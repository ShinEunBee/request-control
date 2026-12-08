import BeforeIsLoading from './steps/BeforeIsLoading.tsx'
import After1Debounce from './steps/After1Debounce.tsx'
import After2Abort from './steps/After2Abort.tsx'

function App(){
  return (
    <>
      <h2>기존 방식</h2>
      <BeforeIsLoading />

      <h2>Debounce 적용</h2>
      <After1Debounce />

      <h2>AbortController 적용</h2>
      <After2Abort />
    </>
    )
}

export default App