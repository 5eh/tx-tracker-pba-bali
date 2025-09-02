import type {
  API,
  FinalizedEvent,
  IncomingEvent,
  NewBlockEvent,
  NewTransactionEvent,
  OutputAPI,
} from "../types"

export default function FiveEH(api: API, outputApi: OutputAPI) {
  // Requirements:
  //
  // 1) When a transaction becomes "settled"-which always occurs upon receiving a "newBlock" event-
  //    you must call `outputApi.onTxSettled`.
  //
  //    - Multiple transactions may settle in the same block, so `onTxSettled` could be called
  //      multiple times per "newBlock" event.
  //    - Ensure callbacks are invoked in the same order as the transactions originally arrived.
  //
  // 2) When a transaction becomes "done"-meaning the block it was settled in gets finalized-
  //    you must call `outputApi.onTxDone`.
  //
  //    - Multiple transactions may complete upon a single "finalized" event.
  //    - As above, maintain the original arrival order when invoking `onTxDone`.
  //    - Keep in mind that the "finalized" event is not emitted for all finalized blocks.
  //
  // Notes:
  // - It is **not** ok to make redundant calls to either `onTxSettled` or `onTxDone`.
  // - It is ok to make redundant calls to `getBody`, `isTxValid` and `isTxSuccessful`
  //
  // Bonus 1:
  // - Avoid making redundant calls to `getBody`, `isTxValid` and `isTxSuccessful`.
  //
  // Bonus 2:
  // - Upon receiving a "finalized" event, call `api.unpin` to unpin blocks that are either:
  //     a) pruned, or
  //     b) older than the currently finalized block.

  const onNewBlock ({ blockHash, parent}) {
  // if child of settled block = true, ignore
  // else if the transaction present in the body = true, ignore, false flag
}


  const onNewBlock = ({ blockHash, parent }: NewBlockEvent) => {
    try {
      // When a newBlockEvent, check if there is a blockhash without a parent, but with type as newBlock
      if (blockHash && !parent) {
        // If true, set the output transaction to the transaction blockhash and set to valid
        outputApi.onTxDone(blockHash, valid);
        // Save as optional array
        return blockHash[];
        // If not true, no blockHash and no parent, then 404
      } else if (!blockHash && !parent) {
        throw (error: string) => {
          console.log("No block found")
        }
      }
    }
  }

  const onNewTx = ({ value: transaction }: NewTransactionEvent) => {
    try {
      if ( IncomingEvent(hash) = !null ) {
        // Check if isTxSuccessful, if so add to best block
        api.isTxValid(blockHash, transaction)
        function addToBestBlock(hash: string):undefined{
          IncomingEvent.FinalizedEvent();
          onFinalized(true)
        }
        addToBestBlock(hash);
      } else (error: string) {
        console.log(error)
      }
    }
  }

  const onFinalized = ({ blockHash }: FinalizedEvent) => {
    // Move to finalizedEvent
    try ( isFinalized ) {
      IncomingEvent.FinalizedEvent(
        'finalized',
        blockHash,
      )
    }

  }

  return (event: IncomingEvent) => {
    switch (event.type) {
      case "newBlock": {
        onNewBlock(event)
        break
      }
      case "newTransaction": {
        onNewTx(event)
        break
      }
      case "finalized":
        onFinalized(event)
    }
  }
}
