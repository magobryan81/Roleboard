import React from 'react'
import Button from '@/components/ui/Button'

const Board = () => {
  return (
    <>
      <div>
        <div className="board-header">
          <div>
            <h2>Jobs</h2>
            <span>Keep track of your applied jobs all in one place</span>
          </div>
          <div>
            <input type="date" />
            <Button>
              Add Job
            </Button>
          </div>
        </div>
        <div className="board-content">
          <div></div>
          <div></div>
        </div>
      </div>
    </>
  )
}

export default Board