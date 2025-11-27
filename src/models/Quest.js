/**
 * Quest Model
 * Represents a challenge/quest that users can complete for rewards
 */

export class Quest {
  constructor({
    id,
    title,
    description,
    type,
    target,
    progress = 0,
    action,
    reward,
    icon,
    completed = false,
    claimedAt = null,
  }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.type = type; // 'DAILY', 'WEEKLY', 'MILESTONE'
    this.target = target; // Number to complete quest
    this.progress = progress; // Current progress
    this.action = action; // Action type to track (POST, HYPE, etc.)
    this.reward = reward; // { points, badge }
    this.icon = icon;
    this.completed = completed;
    this.claimedAt = claimedAt; // Timestamp when reward claimed
  }

  // Check if quest is completed
  isCompleted() {
    return this.progress >= this.target;
  }

  // Get completion percentage
  getProgress() {
    return Math.min((this.progress / this.target) * 100, 100);
  }

  // Increment progress
  incrementProgress(amount = 1) {
    this.progress = Math.min(this.progress + amount, this.target);
    if (this.isCompleted()) {
      this.completed = true;
    }
  }

  // Reset progress (for daily/weekly quests)
  reset() {
    this.progress = 0;
    this.completed = false;
    this.claimedAt = null;
  }

  // Claim reward
  claimReward() {
    if (!this.isCompleted()) {
      throw new Error('Quest not completed yet');
    }
    if (this.claimedAt) {
      throw new Error('Reward already claimed');
    }
    this.claimedAt = new Date().toISOString();
    return this.reward;
  }

  // Serialize to JSON for storage
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      type: this.type,
      target: this.target,
      progress: this.progress,
      action: this.action,
      reward: this.reward,
      icon: this.icon,
      completed: this.completed,
      claimedAt: this.claimedAt,
    };
  }

  // Create from stored JSON
  static fromJSON(data) {
    return new Quest(data);
  }
}

export default Quest;
