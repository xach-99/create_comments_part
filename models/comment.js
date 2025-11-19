
export default (sequelize, DataTypes) => {
    const Comment = sequelize.define('Comment', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        user_id: DataTypes.INTEGER,
        content: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }, {
        tableName: 'comments',
        timestamps: false
    });

    return Comment;
}