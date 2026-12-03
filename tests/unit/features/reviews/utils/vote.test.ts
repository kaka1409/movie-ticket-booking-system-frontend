import { describe, expect, it } from "vitest";

import { applyVoteChange } from "@/features/reviews/utils/vote";

const NONE = { upvoteCount: 0, downvoteCount: 0, myVote: null } as const;

describe("applyVoteChange", () => {
  it("adds an upvote from no vote", () => {
    expect(applyVoteChange({ ...NONE }, "up")).toEqual({
      upvoteCount: 1,
      downvoteCount: 0,
      myVote: "up",
    });
  });

  it("clears the current vote when next is null", () => {
    const current = { upvoteCount: 3, downvoteCount: 1, myVote: "up" as const };
    expect(applyVoteChange(current, null)).toEqual({
      upvoteCount: 2,
      downvoteCount: 1,
      myVote: null,
    });
  });

  it("switches sides by decrementing the old tally and incrementing the new", () => {
    const current = { upvoteCount: 5, downvoteCount: 2, myVote: "up" as const };
    expect(applyVoteChange(current, "down")).toEqual({
      upvoteCount: 4,
      downvoteCount: 3,
      myVote: "down",
    });
  });

  it("is idempotent when the same vote is re-applied", () => {
    const current = { upvoteCount: 4, downvoteCount: 2, myVote: "down" as const };
    expect(applyVoteChange(current, "down")).toEqual(current);
  });

  it("never lets a tally go below zero", () => {
    const current = { upvoteCount: 0, downvoteCount: 0, myVote: "up" as const };
    expect(applyVoteChange(current, null).upvoteCount).toBe(0);
  });
});
