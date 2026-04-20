const { SlashCommandBuilder, MessageFlags, ChannelType } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName('fetch-images').setDescription('Fetches Embed Images from a specific channel.').addChannelOption((option) =>
        option
            .setName('channel')
            .setDescription('The channel to get posts from')
            .setRequired(true)
            // Ensure the user can only select a TextChannel for output
            .addChannelTypes(ChannelType.GuildText),

    ).addIntegerOption((option) => 
        option
            .setName('count')
            .setDescription('The amount of entries to get.')
            .setRequired(true)
            .setMinValue(1)
        ),
    async execute(interaction) {

        const messageCollection = [];

        const channel = interaction.options.getChannel('channel');
        let i = 1;

        let limit = interaction.options.getInteger('count');
        //TODO: Validation

        channel.messages.fetch({ 'limit': limit, cache: false })
            .then(messages => {

                messages.forEach(msg => {

                    //console.log(JSON.stringify(msg.embeds))
                    msg.embeds.forEach(embedimage => {
                        messageCollection.push({
                            'filename': i + " - (" + 'AuthorName' + ')',
                            'url': embedimage.image.url
                        });
                        i += 1;
                    })

                })
                console.log(JSON.stringify(messageCollection));

            })
            .catch(console.error);

        await interaction.reply({ content: 'Pong!', flags: MessageFlags.Ephemeral });

    },
};


