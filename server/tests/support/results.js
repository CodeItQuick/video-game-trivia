/**
Writes finished sittings to a results repository one at a time, in the order given.
*/
export async function storeResults(repository, records) {
    for (const record of records) {await repository.save(record);}
}
