import { Index as UpstashIndex } from '@upstash/vector'

const index = new UpstashIndex();

export const queryMovies = async ({
    query,
    filters,
    topK = 5
}: {
    query: string,
    filters?: any,
    topK?: number
}) => {
    return await index.query({
        data: query,
        topK,
        filter: filters,
        includeMetadata: true,
        includeData: true,
    });
}
